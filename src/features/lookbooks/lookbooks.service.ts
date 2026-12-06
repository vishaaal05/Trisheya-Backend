import { prisma } from '../../config/prisma.js';
import { mapProductToDto } from '../products/products.mapper.js';

export async function getLookbooks() {
  const lookbooks = await prisma.lookbook.findMany({
    include: {
      items: {
        orderBy: { sortOrder: 'asc' },
        include: {
          product: {
            include: {
              colors: true,
              variants: true,
            },
          },
        },
      },
    },
    orderBy: { id: 'asc' },
  });

  return lookbooks.map((look) => ({
    id: look.id,
    slug: look.slug,
    title: look.title,
    subtitle: look.subtitle,
    occasion: look.occasion,
    coverImage: look.coverImage,
    resolvedItems: look.items.map((item) => ({
      role: item.role,
      product: mapProductToDto(item.product),
    })),
  }));
}
