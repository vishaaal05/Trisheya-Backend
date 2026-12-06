import { ProductBadge, ProductCategory, SizeOption } from '@prisma/client';

export interface ProductColorDto {
  name: string;
  hex: string;
  images: string[];
}

export interface ProductDto {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  craftStory: string;
  gender: string;
  category: string;
  fit: string;
  fabric: string;
  gsm: number;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  expressDelivery: boolean;
  sizes: SizeOption[];
  stockBySize: Partial<Record<SizeOption, number>>;
  colors: ProductColorDto[];
  careInstructions: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export const CATEGORY_FROM_API: Record<string, ProductCategory> = {
  'oversized-tees': ProductCategory.oversized_tees,
  'embroidered-shirts': ProductCategory.embroidered_shirts,
  'co-ords': ProductCategory.co_ords,
  layers: ProductCategory.layers,
  bottoms: ProductCategory.bottoms,
};

export const CATEGORY_TO_API: Record<ProductCategory, string> = {
  oversized_tees: 'oversized-tees',
  embroidered_shirts: 'embroidered-shirts',
  co_ords: 'co-ords',
  layers: 'layers',
  bottoms: 'bottoms',
};

export const BADGE_TO_API: Record<ProductBadge, string> = {
  BESTSELLER: 'BESTSELLER',
  NEW_DROP: 'NEW DROP',
  LIMITED_BATCH: 'LIMITED BATCH',
  ATELIER: 'ATELIER',
};
