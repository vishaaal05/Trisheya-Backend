import { z } from 'zod';

export const applyPromoSchema = z.object({
  code: z.string().min(1),
  subtotal: z.number().nonnegative(),
});

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']),
        colorName: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .min(1, 'At least one item is required'),
  shippingAddress: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit mobile number'),
    addressLine1: z.string().min(5),
    addressLine2: z.string().optional(),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
  }),
  paymentMethod: z.enum(['UPI', 'CARD', 'COD']),
  deliverySpeed: z.enum(['EXPRESS', 'STANDARD']),
  promoCode: z.string().optional(),
});
