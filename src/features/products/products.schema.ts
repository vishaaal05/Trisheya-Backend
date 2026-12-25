import { z } from 'zod';

export const productQuerySchema = z.object({
  gender: z.string().optional(),
  category: z.string().optional(),
  fit: z.string().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  search: z.string().optional(),
  featured: z
    .string()
    .optional()
    .transform((v) => v === 'true'),
  newArrival: z
    .string()
    .optional()
    .transform((v) => v === 'true'),
  express: z
    .string()
    .optional()
    .transform((v) => v === 'true'),
  sort: z.enum(['featured', 'newest', 'price-asc', 'price-desc']).optional(),
  page: z.coerce.number().optional(),
  limit: z.coerce.number().optional(),
});

export const createReviewSchema = z.object({
  authorName: z.string().min(2, 'Enter your name'),
  rating: z.number().int().min(1).max(5),
  fitFeedback: z.enum(['True to Size', 'Great for Lean Frames', 'Relaxed Drape', 'Runs Slightly Loose']),
  comment: z.string().min(6, 'Please write a short review'),
});

export type ProductQueryParams = z.infer<typeof productQuerySchema>;
