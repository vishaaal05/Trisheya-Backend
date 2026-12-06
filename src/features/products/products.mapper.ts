import { Prisma, SizeOption } from '@prisma/client';
import { BADGE_TO_API, CATEGORY_TO_API, ProductDto } from './products.types.js';

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: {
    colors: true;
    variants: true;
  };
}>;

const SIZE_ORDER: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function mapProductToDto(product: ProductWithRelations): ProductDto {
  const sortedVariants = [...product.variants].sort(
    (a, b) => SIZE_ORDER.indexOf(a.size) - SIZE_ORDER.indexOf(b.size)
  );

  const sizes = sortedVariants.map((v) => v.size);
  const stockBySize: Partial<Record<SizeOption, number>> = {};
  for (const v of sortedVariants) {
    stockBySize[v.size] = v.stock;
  }

  const sortedColors = [...product.colors].sort((a, b) => a.sortOrder - b.sortOrder);

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    description: product.description,
    craftStory: product.craftStory,
    gender: product.gender,
    category: CATEGORY_TO_API[product.category],
    fit: product.fit,
    fabric: product.fabric,
    gsm: product.gsm,
    price: product.price,
    compareAtPrice: product.compareAtPrice ?? undefined,
    badge: product.badge ? BADGE_TO_API[product.badge] : undefined,
    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,
    expressDelivery: product.expressDelivery,
    sizes,
    stockBySize,
    colors: sortedColors.map((c) => ({
      name: c.name,
      hex: c.hex,
      images: c.images,
    })),
    careInstructions: product.careInstructions,
    tags: product.tags,
    rating: product.rating,
    reviewCount: product.reviewCount,
    createdAt: product.createdAt.toISOString(),
  };
}
