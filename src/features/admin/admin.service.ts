import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { OrderStatus, ProductBadge } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/utils/AppError.js';
import { mapProductToDto } from '../products/products.mapper.js';
import { CATEGORY_FROM_API, FIT_FROM_API } from '../products/products.types.js';
import { CreateProductInput, UpdateProductInput } from './admin.schema.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOADS_DIR = path.resolve(__dirname, '../../../uploads');

const BADGE_FROM_API: Record<string, ProductBadge> = {
  BESTSELLER: ProductBadge.BESTSELLER,
  'NEW DROP': ProductBadge.NEW_DROP,
  'LIMITED BATCH': ProductBadge.LIMITED_BATCH,
  ATELIER: ProductBadge.ATELIER,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export async function getDashboardStats() {
  const [
    totalProducts,
    totalOrders,
    totalCustomers,
    totalSubscribers,
    revenueAgg,
    lowStockVariants,
    recentOrders,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.newsletterSubscriber.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.productVariant.findMany({
      where: { stock: { lte: 3 } },
      include: { product: { select: { id: true, name: true, slug: true } } },
      orderBy: { stock: 'asc' },
      take: 8,
    }),
    prisma.order.findMany({
      include: { items: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    }),
  ]);

  return {
    metrics: {
      totalRevenue: revenueAgg._sum.total ?? 0,
      totalOrders,
      totalProducts,
      totalCustomers,
      totalSubscribers,
    },
    lowStockVariants: lowStockVariants.map((v) => ({
      productId: v.product.id,
      productName: v.product.name,
      slug: v.product.slug,
      size: v.size,
      stock: v.stock,
    })),
    recentOrders,
  };
}

export async function listAdminProducts() {
  const products = await prisma.product.findMany({
    include: {
      colors: true,
      variants: true,
      _count: { select: { orderItems: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return products.map((p) => ({
    ...mapProductToDto(p),
    totalStock: p.variants.reduce((sum, v) => sum + v.stock, 0),
    ordersCount: p._count.orderItems,
  }));
}

export async function createProduct(input: CreateProductInput) {
  const baseSlug = slugify(input.slug || input.name);
  if (!baseSlug) {
    throw new AppError('Could not generate a valid slug from product name.', 400);
  }

  const existing = await prisma.product.findUnique({ where: { slug: baseSlug } });
  const finalSlug = existing
    ? `${baseSlug}-${crypto.randomUUID().slice(0, 4)}`
    : baseSlug;

  const productId = `tri-${crypto.randomUUID().slice(0, 6)}`;
  const prismaCategory = CATEGORY_FROM_API[input.category];
  if (!prismaCategory) {
    throw new AppError('Invalid product category.', 400);
  }

  const created = await prisma.product.create({
    data: {
      id: productId,
      slug: finalSlug,
      name: input.name.trim(),
      subtitle: input.subtitle.trim(),
      description: input.description.trim(),
      craftStory: input.craftStory.trim(),
      gender: input.gender,
      category: prismaCategory,
      fit: FIT_FROM_API[input.fit.toLowerCase()] ?? 'Oversized',
      fabric: input.fabric.trim(),
      gsm: input.gsm,
      modelInfo: input.modelInfo?.trim() || null,
      price: input.price,
      compareAtPrice: input.compareAtPrice ?? null,
      badge: input.badge ? BADGE_FROM_API[input.badge] : null,
      isFeatured: input.isFeatured,
      isNewArrival: input.isNewArrival,
      expressDelivery: input.expressDelivery,
      careInstructions: input.careInstructions,
      tags: input.tags.map((t) => t.trim().toLowerCase()),
      colors: {
        create: input.colors.map((c, idx) => ({
          name: c.name.trim(),
          hex: c.hex,
          images: c.images,
          sortOrder: idx,
        })),
      },
      variants: {
        create: input.variants.map((v) => ({
          size: v.size,
          stock: v.stock,
        })),
      },
    },
    include: {
      colors: true,
      variants: true,
    },
  });

  return mapProductToDto(created);
}

export async function updateProduct(id: string, input: UpdateProductInput) {
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError('Product not found.', 404);
  }

  if (input.slug && input.slug !== existing.slug) {
    const conflict = await prisma.product.findUnique({ where: { slug: input.slug } });
    if (conflict && conflict.id !== id) {
      throw new AppError('Another product already uses this slug.', 409);
    }
  }

  const updated = await prisma.$transaction(async (tx) => {
    if (input.colors) {
      await tx.productColor.deleteMany({ where: { productId: id } });
      await tx.productColor.createMany({
        data: input.colors.map((c, idx) => ({
          productId: id,
          name: c.name.trim(),
          hex: c.hex,
          images: c.images,
          sortOrder: idx,
        })),
      });
    }

    if (input.variants) {
      await tx.productVariant.deleteMany({ where: { productId: id } });
      await tx.productVariant.createMany({
        data: input.variants.map((v) => ({
          productId: id,
          size: v.size,
          stock: v.stock,
        })),
      });
    }

    return tx.product.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name.trim() }),
        ...(input.slug !== undefined && { slug: slugify(input.slug) }),
        ...(input.subtitle !== undefined && { subtitle: input.subtitle.trim() }),
        ...(input.description !== undefined && { description: input.description.trim() }),
        ...(input.craftStory !== undefined && { craftStory: input.craftStory.trim() }),
        ...(input.gender !== undefined && { gender: input.gender }),
        ...(input.category !== undefined && { category: CATEGORY_FROM_API[input.category] }),
        ...(input.fit !== undefined && {
          fit: FIT_FROM_API[input.fit.toLowerCase()] ?? 'Oversized',
        }),
        ...(input.fabric !== undefined && { fabric: input.fabric.trim() }),
        ...(input.gsm !== undefined && { gsm: input.gsm }),
        ...(input.modelInfo !== undefined && {
          modelInfo: input.modelInfo?.trim() || null,
        }),
        ...(input.price !== undefined && { price: input.price }),
        ...(input.compareAtPrice !== undefined && {
          compareAtPrice: input.compareAtPrice,
        }),
        ...(input.badge !== undefined && {
          badge: input.badge ? BADGE_FROM_API[input.badge] : null,
        }),
        ...(input.isFeatured !== undefined && { isFeatured: input.isFeatured }),
        ...(input.isNewArrival !== undefined && { isNewArrival: input.isNewArrival }),
        ...(input.expressDelivery !== undefined && {
          expressDelivery: input.expressDelivery,
        }),
        ...(input.careInstructions !== undefined && {
          careInstructions: input.careInstructions,
        }),
        ...(input.tags !== undefined && {
          tags: input.tags.map((t) => t.trim().toLowerCase()),
        }),
      },
      include: {
        colors: true,
        variants: true,
      },
    });
  });

  return mapProductToDto(updated);
}

export async function deleteProduct(id: string) {
  const existing = await prisma.product.findUnique({
    where: { id },
    include: { _count: { select: { orderItems: true } } },
  });

  if (!existing) {
    throw new AppError('Product not found.', 404);
  }

  if (existing._count.orderItems > 0) {
    throw new AppError(
      'Cannot delete a product that appears in existing customer orders. Edit its stock to 0 instead.',
      400
    );
  }

  await prisma.product.delete({ where: { id } });
  return { deletedId: id };
}

export async function listAdminOrders() {
  return prisma.order.findMany({
    include: {
      items: true,
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const existing = await prisma.order.findUnique({ where: { id: orderId } });
  if (!existing) {
    throw new AppError('Order not found.', 404);
  }

  return prisma.order.update({
    where: { id: orderId },
    data: { status },
    include: { items: true },
  });
}

export async function listPromos() {
  return prisma.promoCode.findMany({ orderBy: { code: 'asc' } });
}

export async function createPromo(input: {
  code: string;
  discountPercent: number;
  minOrder: number;
  label: string;
}) {
  const normalized = input.code.trim().toUpperCase();
  const existing = await prisma.promoCode.findUnique({ where: { code: normalized } });
  if (existing) {
    throw new AppError(`Promo code ${normalized} already exists.`, 409);
  }

  return prisma.promoCode.create({
    data: {
      code: normalized,
      discountPercent: input.discountPercent,
      minOrder: input.minOrder,
      label: input.label.trim(),
      isActive: true,
    },
  });
}

export async function togglePromo(id: string) {
  const promo = await prisma.promoCode.findUnique({ where: { id } });
  if (!promo) {
    throw new AppError('Promo code not found.', 404);
  }
  return prisma.promoCode.update({
    where: { id },
    data: { isActive: !promo.isActive },
  });
}

export function saveUploadedImage(filename: string, dataUrl: string): string {
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);
  if (!match) {
    throw new AppError('Only PNG, JPEG, or WebP images are supported.', 400);
  }

  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) {
    throw new AppError('Image must be smaller than 5 MB.', 400);
  }

  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }

  const safeBase = slugify(path.parse(filename).name) || 'product';
  const storedName = `${safeBase}-${crypto.randomUUID().slice(0, 6)}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, storedName), buffer);

  return `/uploads/${storedName}`;
}
