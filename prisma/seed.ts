import { PrismaClient, ProductBadge, ProductCategory, SizeOption, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { LOOKBOOKS, PRODUCTS, PROMO_CODES } from '../src/data/catalog.js';

const prisma = new PrismaClient();

const CATEGORY_MAP: Record<string, ProductCategory> = {
  'oversized-tees': ProductCategory.oversized_tees,
  'embroidered-shirts': ProductCategory.embroidered_shirts,
  'co-ords': ProductCategory.co_ords,
  layers: ProductCategory.layers,
  bottoms: ProductCategory.bottoms,
};

const BADGE_MAP: Record<string, ProductBadge> = {
  BESTSELLER: ProductBadge.BESTSELLER,
  'NEW DROP': ProductBadge.NEW_DROP,
  'LIMITED BATCH': ProductBadge.LIMITED_BATCH,
  ATELIER: ProductBadge.ATELIER,
};

async function main() {
  console.log('✦ Seeding Trisheya PostgreSQL database...');

  // Seed Default Admin Account
  const adminPasswordHash = await bcrypt.hash('Admin@Trisheya2026', 10);
  await prisma.user.upsert({
    where: { email: 'admin@trisheya.in' },
    update: { role: UserRole.ADMIN },
    create: {
      name: 'Trisheya Atelier Admin',
      email: 'admin@trisheya.in',
      phone: '9999999999',
      passwordHash: adminPasswordHash,
      role: UserRole.ADMIN,
    },
  });

  // Seed Promo Codes
  for (const promo of Object.values(PROMO_CODES)) {
    await prisma.promoCode.upsert({
      where: { code: promo.code },
      update: {
        discountPercent: promo.discountPercent,
        minOrder: promo.minOrder,
        label: promo.label,
        isActive: true,
      },
      create: {
        code: promo.code,
        discountPercent: promo.discountPercent,
        minOrder: promo.minOrder,
        label: promo.label,
        isActive: true,
      },
    });
  }

  // Seed Products, Colors, and Size Stock Variants
  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        description: p.description,
        craftStory: p.craftStory,
        gender: p.gender,
        category: CATEGORY_MAP[p.category],
        fit: p.fit,
        fabric: p.fabric,
        gsm: p.gsm,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        badge: p.badge ? BADGE_MAP[p.badge] : null,
        isFeatured: p.isFeatured,
        isNewArrival: p.isNewArrival,
        expressDelivery: p.expressDelivery,
        careInstructions: p.careInstructions,
        tags: p.tags,
        rating: p.rating,
        reviewCount: p.reviewCount,
      },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        description: p.description,
        craftStory: p.craftStory,
        gender: p.gender,
        category: CATEGORY_MAP[p.category],
        fit: p.fit,
        fabric: p.fabric,
        gsm: p.gsm,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        badge: p.badge ? BADGE_MAP[p.badge] : null,
        isFeatured: p.isFeatured,
        isNewArrival: p.isNewArrival,
        expressDelivery: p.expressDelivery,
        careInstructions: p.careInstructions,
        tags: p.tags,
        rating: p.rating,
        reviewCount: p.reviewCount,
        createdAt: new Date(p.createdAt),
      },
    });

    await prisma.productColor.deleteMany({ where: { productId: p.id } });
    await prisma.productColor.createMany({
      data: p.colors.map((c, idx) => ({
        productId: p.id,
        name: c.name,
        hex: c.hex,
        images: c.images,
        sortOrder: idx,
      })),
    });

    for (const size of p.sizes) {
      const sz = size as SizeOption;
      const stock = p.stockBySize[size] ?? 5;
      await prisma.productVariant.upsert({
        where: { productId_size: { productId: p.id, size: sz } },
        update: { stock },
        create: { productId: p.id, size: sz, stock },
      });
    }
  }

  // Seed Lookbooks
  for (const look of LOOKBOOKS) {
    await prisma.lookbook.upsert({
      where: { id: look.id },
      update: {
        slug: look.slug,
        title: look.title,
        subtitle: look.subtitle,
        occasion: look.occasion,
        coverImage: look.coverImage,
      },
      create: {
        id: look.id,
        slug: look.slug,
        title: look.title,
        subtitle: look.subtitle,
        occasion: look.occasion,
        coverImage: look.coverImage,
      },
    });

    await prisma.lookbookItem.deleteMany({ where: { lookbookId: look.id } });
    await prisma.lookbookItem.createMany({
      data: look.items.map((item, idx) => ({
        lookbookId: look.id,
        productId: item.productId,
        role: item.role,
        sortOrder: idx,
      })),
    });
  }

  console.log(`✓ Seeded ${PRODUCTS.length} products, ${LOOKBOOKS.length} lookbooks, and ${Object.keys(PROMO_CODES).length} promo codes.`);
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
