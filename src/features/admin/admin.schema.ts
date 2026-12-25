import { z } from 'zod';

const colorVariantSchema = z.object({
  name: z.string().min(1, 'Color name is required'),
  hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Enter a valid 6-digit hex color'),
  images: z.array(z.string().min(1)).min(1, 'At least one product image is required'),
});

const sizeVariantSchema = z.object({
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']),
  stock: z.number().int().min(0).max(9999),
});

export const createProductSchema = z.object({
  name: z.string().min(2, 'Product name must be at least 2 characters'),
  slug: z.string().min(2).optional(),
  subtitle: z.string().min(3, 'Subtitle is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  craftStory: z.string().min(5, 'Craft story is required'),
  gender: z.enum(['men', 'women', 'unisex']),
  category: z.enum([
    'oversized-tees',
    'embroidered-shirts',
    'co-ords',
    'layers',
    'bottoms',
  ]),
  fit: z.enum(['Oversized', 'Relaxed', 'Regular', 'Slim Fit', 'Tailored', 'Boxy']),
  fabric: z.string().min(2, 'Fabric composition is required'),
  gsm: z.number().int().min(80).max(800),
  modelInfo: z.string().optional().nullable(),
  price: z.number().int().min(100),
  compareAtPrice: z.number().int().min(100).optional().nullable(),
  badge: z
    .enum(['BESTSELLER', 'NEW DROP', 'LIMITED BATCH', 'ATELIER'])
    .optional()
    .nullable(),
  isFeatured: z.boolean().default(false),
  isNewArrival: z.boolean().default(true),
  expressDelivery: z.boolean().default(true),
  careInstructions: z.array(z.string().min(1)).default(['Cold gentle hand wash inside out']),
  tags: z.array(z.string().min(1)).default([]),
  colors: z.array(colorVariantSchema).min(1, 'At least one color variant is required'),
  variants: z.array(sizeVariantSchema).min(1, 'At least one size variant is required'),
});

export const updateProductSchema = createProductSchema.partial();

export const updateOrderStatusSchema = z.object({
  status: z.enum(['CONFIRMED', 'CRAFTING', 'DISPATCHED', 'DELIVERED']),
});

export const createPromoSchema = z.object({
  code: z.string().min(3).max(24),
  discountPercent: z.number().int().min(1).max(80),
  minOrder: z.number().int().min(0).default(0),
  label: z.string().min(3),
});

export const uploadImageSchema = z.object({
  filename: z.string().min(1),
  dataUrl: z.string().startsWith('data:image/'),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
