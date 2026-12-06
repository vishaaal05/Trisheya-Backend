import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/utils/AppError.js';
import { CreateOrderInput } from './orders.types.js';

type OrderWithItems = Prisma.OrderGetPayload<{
  include: { items: true };
}>;

function mapOrderToDto(order: OrderWithItems) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    userId: order.userId ?? undefined,
    items: order.items,
    shippingAddress: order.shippingAddress,
    paymentMethod: order.paymentMethod,
    deliverySpeed: order.deliverySpeed,
    promoCode: order.promoCode ?? undefined,
    subtotal: order.subtotal,
    discount: order.discount,
    shippingFee: order.shippingFee,
    total: order.total,
    status: order.status,
    estimatedDelivery: order.estimatedDelivery,
    createdAt: order.createdAt.toISOString(),
  };
}

export async function validatePromoCode(codeRaw: string, subtotal: number) {
  const normalized = codeRaw.trim().toUpperCase();
  const promo = await prisma.promoCode.findFirst({
    where: { code: normalized, isActive: true },
  });

  if (!promo) {
    throw new AppError('Invalid promo code. Try TRISHEYA10 or ATELIER15.', 400);
  }

  if (subtotal < promo.minOrder) {
    throw new AppError(
      `${promo.code} requires a minimum bag total of ₹${promo.minOrder.toLocaleString('en-IN')}.`,
      400
    );
  }

  const discount = Math.round((subtotal * promo.discountPercent) / 100);
  return {
    code: promo.code,
    discountPercent: promo.discountPercent,
    minOrder: promo.minOrder,
    label: promo.label,
    discount,
  };
}

export async function createOrder(input: CreateOrderInput) {
  if (!input.items.length) {
    throw new AppError('Your shopping bag is empty.', 400);
  }

  const order = await prisma.$transaction(async (tx) => {
    const productIds = [...new Set(input.items.map((i) => i.productId))];
    const products = await tx.product.findMany({
      where: { id: { in: productIds } },
      include: { colors: true, variants: true },
    });

    const productMap = new Map(products.map((p) => [p.id, p]));

    const resolvedItems = [];
    for (const item of input.items) {
      const product = productMap.get(item.productId);
      if (!product) {
        throw new AppError(`Product ${item.productId} is no longer available.`, 400);
      }

      const variant = product.variants.find((v) => v.size === item.size);
      if (!variant) {
        throw new AppError(`Size ${item.size} is unavailable for ${product.name}.`, 400);
      }

      if (variant.stock < item.quantity) {
        throw new AppError(
          `Only ${variant.stock} unit(s) left in size ${item.size} for ${product.name}.`,
          400
        );
      }

      await tx.productVariant.update({
        where: { id: variant.id },
        data: { stock: { decrement: item.quantity } },
      });

      const color =
        product.colors.find(
          (c) => c.name.toLowerCase() === item.colorName.toLowerCase()
        ) || product.colors[0];

      const lineTotal = product.price * item.quantity;
      resolvedItems.push({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        image: color?.images[0] ?? '/images/prod-olive-tee.jpg',
        size: item.size,
        colorName: color?.name ?? item.colorName,
        quantity: item.quantity,
        unitPrice: product.price,
        lineTotal,
      });
    }

    const subtotal = resolvedItems.reduce((sum, i) => sum + i.lineTotal, 0);

    let discount = 0;
    let appliedPromo: string | null = null;
    if (input.promoCode && input.promoCode.trim()) {
      const promo = await validatePromoCode(input.promoCode, subtotal);
      discount = promo.discount;
      appliedPromo = promo.code;
    }

    const freeShippingThreshold = 1999;
    const standardFee = subtotal - discount >= freeShippingThreshold ? 0 : 149;
    const shippingFee = input.deliverySpeed === 'EXPRESS' ? 199 : standardFee;
    const total = Math.max(0, subtotal - discount + shippingFee);

    const orderNumber = `TRS-${Math.floor(100000 + Math.random() * 900000)}`;

    return tx.order.create({
      data: {
        orderNumber,
        userId: input.userId ?? null,
        shippingAddress: input.shippingAddress as unknown as Prisma.InputJsonValue,
        paymentMethod: input.paymentMethod,
        deliverySpeed: input.deliverySpeed,
        promoCode: appliedPromo,
        subtotal,
        discount,
        shippingFee,
        total,
        status: 'CONFIRMED',
        estimatedDelivery:
          input.deliverySpeed === 'EXPRESS' ? '1–2 Business Days' : '3–5 Business Days',
        items: {
          create: resolvedItems,
        },
      },
      include: {
        items: true,
      },
    });
  });

  return mapOrderToDto(order);
}

export async function getOrdersForUser(userId: string) {
  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
  return orders.map(mapOrderToDto);
}

export async function getOrderByNumber(orderNumber: string) {
  const trimmed = orderNumber.trim();
  const order = await prisma.order.findFirst({
    where: {
      OR: [
        { orderNumber: { equals: trimmed, mode: 'insensitive' } },
        { id: trimmed },
      ],
    },
    include: { items: true },
  });

  if (!order) {
    throw new AppError('Order not found.', 404);
  }
  return mapOrderToDto(order);
}
