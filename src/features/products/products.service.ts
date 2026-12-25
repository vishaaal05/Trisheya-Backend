import { FitType, GenderCategory, Prisma, ProductCategory, SizeOption } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/utils/AppError.js';
import { mapProductToDto } from './products.mapper.js';
import { ProductQueryParams } from './products.schema.js';
import { CATEGORY_FROM_API, FIT_FROM_API } from './products.types.js';

export async function listProducts(query: ProductQueryParams) {
  const andConditions: Prisma.ProductWhereInput[] = [];

  if (query.gender && query.gender !== 'all') {
    const g = query.gender.toLowerCase() as GenderCategory;
    if (['men', 'women', 'unisex'].includes(g)) {
      andConditions.push({
        gender: { in: g === 'unisex' ? ['unisex'] : [g, 'unisex'] },
      });
    }
  }

  if (query.category && query.category !== 'all') {
    const mappedCategories = query.category
      .split(',')
      .map((c) => CATEGORY_FROM_API[c.trim().toLowerCase()])
      .filter((c): c is ProductCategory => Boolean(c));

    if (mappedCategories.length > 0) {
      andConditions.push({ category: { in: mappedCategories } });
    }
  }

  if (query.fit && query.fit !== 'all') {
    const fits = query.fit
      .split(',')
      .map((f) => FIT_FROM_API[f.trim().toLowerCase()])
      .filter((f): f is FitType => Boolean(f));

    if (fits.length > 0) {
      andConditions.push({ fit: { in: fits } });
    }
  }

  if (query.size) {
    const sizes = query.size
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter((s): s is SizeOption => ['XS', 'S', 'M', 'L', 'XL', 'XXL'].includes(s));

    if (sizes.length > 0) {
      andConditions.push({
        variants: {
          some: {
            size: { in: sizes },
            stock: { gt: 0 },
          },
        },
      });
    }
  }

  if (query.color) {
    andConditions.push({
      colors: {
        some: {
          name: { contains: query.color.trim(), mode: 'insensitive' },
        },
      },
    });
  }

  if (typeof query.minPrice === 'number' && !Number.isNaN(query.minPrice)) {
    andConditions.push({ price: { gte: query.minPrice } });
  }

  if (typeof query.maxPrice === 'number' && !Number.isNaN(query.maxPrice)) {
    andConditions.push({ price: { lte: query.maxPrice } });
  }

  if (query.featured) {
    andConditions.push({ isFeatured: true });
  }

  if (query.newArrival) {
    andConditions.push({ isNewArrival: true });
  }

  if (query.express) {
    andConditions.push({ expressDelivery: true });
  }

  if (query.search && query.search.trim().length > 0) {
    const q = query.search.trim();
    andConditions.push({
      OR: [
        { name: { contains: q, mode: 'insensitive' } },
        { subtitle: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        { tags: { has: q.toLowerCase() } },
      ],
    });
  }

  const where: Prisma.ProductWhereInput =
    andConditions.length > 0 ? { AND: andConditions } : {};

  let orderBy: Prisma.ProductOrderByWithRelationInput[] = [
    { isFeatured: 'desc' },
    { rating: 'desc' },
  ];
  if (query.sort === 'newest') {
    orderBy = [{ createdAt: 'desc' }];
  } else if (query.sort === 'price-asc') {
    orderBy = [{ price: 'asc' }];
  } else if (query.sort === 'price-desc') {
    orderBy = [{ price: 'desc' }];
  }

  const page = Math.max(1, query.page || 1);
  const limit = Math.min(48, Math.max(1, query.limit || 24));
  const skip = (page - 1) * limit;

  const [total, records] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      include: { colors: true, variants: true },
      orderBy,
      skip,
      take: limit,
    }),
  ]);

  return {
    products: records.map(mapProductToDto),
    meta: {
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug }, { id: slug }],
    },
    include: {
      colors: true,
      variants: true,
      reviews: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const relatedRecords = await prisma.product.findMany({
    where: {
      id: { not: product.id },
      OR: [{ category: product.category }, { gender: product.gender }],
    },
    include: {
      colors: true,
      variants: true,
    },
    take: 4,
    orderBy: { rating: 'desc' },
  });

  return {
    product: mapProductToDto(product),
    reviews: product.reviews.map((r) => ({
      id: r.id,
      authorName: r.authorName,
      rating: r.rating,
      fitFeedback: r.fitFeedback,
      comment: r.comment,
      verifiedBuyer: r.verifiedBuyer,
      createdAt: r.createdAt.toISOString(),
    })),
    related: relatedRecords.map(mapProductToDto),
  };
}

export async function addProductReview(
  slug: string,
  input: { authorName: string; rating: number; fitFeedback: string; comment: string }
) {
  const product = await prisma.product.findFirst({
    where: { OR: [{ slug }, { id: slug }] },
  });
  if (!product) {
    throw new AppError('Product not found', 404);
  }

  const review = await prisma.review.create({
    data: {
      productId: product.id,
      authorName: input.authorName.trim(),
      rating: input.rating,
      fitFeedback: input.fitFeedback,
      comment: input.comment.trim(),
      verifiedBuyer: false,
    },
  });

  return {
    id: review.id,
    authorName: review.authorName,
    rating: review.rating,
    fitFeedback: review.fitFeedback,
    comment: review.comment,
    verifiedBuyer: review.verifiedBuyer,
    createdAt: review.createdAt.toISOString(),
  };
}

export function estimateDeliveryByPincode(pincode: string) {
  const metroPrefixes = ['11', '40', '56', '60', '50', '70', '41', '38', '30'];
  const isMetro = metroPrefixes.some((prefix) => pincode.startsWith(prefix));
  return {
    pincode,
    serviceable: true,
    expressAvailable: isMetro,
    estimatedDays: isMetro ? '1–2 business days (Express Dispatch)' : '3–5 business days',
    codAvailable: true,
  };
}
