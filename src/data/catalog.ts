import { FitType, GenderCategory, SizeOption } from '@prisma/client';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  craftStory: string;
  gender: GenderCategory;
  category: 'oversized-tees' | 'embroidered-shirts' | 'co-ords' | 'layers' | 'bottoms';
  fit: FitType;
  fabric: string;
  gsm: number;
  price: number;
  compareAtPrice?: number;
  badge?: 'BESTSELLER' | 'NEW DROP' | 'LIMITED BATCH' | 'ATELIER';
  isFeatured: boolean;
  isNewArrival: boolean;
  expressDelivery: boolean;
  sizes: SizeOption[];
  stockBySize: Partial<Record<SizeOption, number>>;
  colors: { name: string; hex: string; images: string[] }[];
  careInstructions: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface Lookbook {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  occasion: string;
  coverImage: string;
  items: { productId: string; role: string }[];
}

export const PROMO_CODES: Record<
  string,
  { code: string; discountPercent: number; minOrder: number; label: string }
> = {
  TRISHEYA10: {
    code: 'TRISHEYA10',
    discountPercent: 10,
    minOrder: 999,
    label: '10% off on orders above ₹999',
  },
  ATELIER15: {
    code: 'ATELIER15',
    discountPercent: 15,
    minOrder: 2499,
    label: '15% Atelier privilege above ₹2,499',
  },
  WELCOME10: {
    code: 'WELCOME10',
    discountPercent: 10,
    minOrder: 0,
    label: '10% Welcome offer on first order',
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'tri-01',
    slug: 'olive-embroidered-oversized-tee',
    name: 'Olive Embroidered Oversized Tee',
    subtitle: '260 GSM Combed Cotton • Gold Botanical Stitch',
    description:
      'Cut in our signature drop-shoulder architectural silhouette from 260 GSM ultra-combed Indian cotton. Finished with a hand-guided antique gold botanical crest across the left chest and dense ribbed collar.',
    craftStory:
      'Each botanical motif takes 38 minutes of precision zari-inspired satin stitching by our Jaipur embroidery collective.',
    gender: 'men',
    category: 'oversized-tees',
    fit: 'Oversized',
    fabric: '100% Super Combed French Terry Cotton',
    gsm: 260,
    price: 1299,
    compareAtPrice: 1799,
    badge: 'BESTSELLER',
    isFeatured: true,
    isNewArrival: false,
    expressDelivery: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { S: 6, M: 3, L: 9, XL: 5, XXL: 2 },
    colors: [
      {
        name: 'Deep Olive',
        hex: '#2B4736',
        images: ['/images/prod-olive-tee.jpg', '/images/craft-embroidery.jpg'],
      },
      {
        name: 'Charcoal Obsidian',
        hex: '#1D1E1C',
        images: ['/images/prod-minimal-black.jpg', '/images/prod-olive-tee.jpg'],
      },
    ],
    careInstructions: [
      'Cold gentle hand wash inside out',
      'Do not bleach or wring over embroidery',
      'Steam press on reverse side',
    ],
    tags: ['oversized', 'embroidery', 'bestseller', 'streetwear', 't-shirt'],
    rating: 4.9,
    reviewCount: 142,
    createdAt: '2026-10-15T10:00:00Z',
  },
  {
    id: 'tri-02',
    slug: 'ivory-floral-atelier-tee',
    name: 'Ivory Floral Embroidery Tee',
    subtitle: '240 GSM Organic Jersey • Forest & Gold Threadwork',
    description:
      'Warm Ivory organic cotton jersey elevated with an intricate hand-sketched wildflower vine embroidered in Deep Forest Green and muted Antique Gold threads.',
    craftStory:
      'Inspired by archival Indian botanical manuscripts, translated into contemporary clean-line needlework.',
    gender: 'women',
    category: 'oversized-tees',
    fit: 'Relaxed',
    fabric: '100% GOTS Certified Organic Cotton',
    gsm: 240,
    price: 1399,
    compareAtPrice: 1899,
    badge: 'NEW DROP',
    isFeatured: true,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockBySize: { XS: 4, S: 8, M: 5, L: 4, XL: 2 },
    colors: [
      {
        name: 'Warm Ivory',
        hex: '#F2ECE0',
        images: ['/images/prod-ivory-floral.jpg', '/images/craft-embroidery.jpg'],
      },
      {
        name: 'Sage Cream',
        hex: '#D7DACB',
        images: ['/images/promo-women.jpg', '/images/prod-ivory-floral.jpg'],
      },
    ],
    careInstructions: [
      'Gentle cold wash inside out',
      'Dry flat in shade',
      'Low iron avoiding direct metallic thread',
    ],
    tags: ['floral', 'ivory', 'embroidery', 'women', 'new'],
    rating: 4.8,
    reviewCount: 96,
    createdAt: '2026-11-28T10:00:00Z',
  },
  {
    id: 'tri-03',
    slug: 'classic-street-embroidered-shirt',
    name: 'Classic Street Embroidered Shirt',
    subtitle: 'Linen-Cotton Blend • Tonal Placket Geometric Stitch',
    description:
      'A relaxed boxy camp-collar shirt engineered with crisp drape and architectural tonal-gold embroidery running discreetly along the placket and hem.',
    craftStory:
      'Woven in small 120-piece batches on shuttle looms before receiving individual artisan geometric stitch detailing.',
    gender: 'men',
    category: 'embroidered-shirts',
    fit: 'Boxy',
    fabric: '55% European Linen, 45% Combed Cotton',
    gsm: 195,
    price: 2199,
    compareAtPrice: 2899,
    badge: 'LIMITED BATCH',
    isFeatured: true,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { S: 3, M: 7, L: 4, XL: 3, XXL: 1 },
    colors: [
      {
        name: 'Raw Cream',
        hex: '#EAE2D2',
        images: ['/images/prod-street-shirt.jpg', '/images/prod-ivory-floral.jpg'],
      },
      {
        name: 'Forest Pine',
        hex: '#17452F',
        images: ['/images/prod-zari-jacket.jpg', '/images/prod-street-shirt.jpg'],
      },
    ],
    careInstructions: [
      'Dry clean recommended for crisp structure',
      'Or cold delicate wash & steam',
    ],
    tags: ['shirt', 'linen', 'boxy', 'limited', 'streetwear'],
    rating: 4.9,
    reviewCount: 78,
    createdAt: '2026-11-22T10:00:00Z',
  },
  {
    id: 'tri-04',
    slug: 'minimal-monogram-embroidered-tee',
    name: 'Minimal Monogram Embroidered Tee',
    subtitle: '280 GSM Heavyweight Jersey • Antique Gold Crest',
    description:
      'Stark minimalism meets heritage craft. Ultra-dense 280 GSM obsidian black jersey accented solely by a micro Antique Gold Trisheya monogram on the collarbone.',
    craftStory:
      'Finished with bio-silicone enzyme wash for a cool matte hand-feel that resists pilling season after season.',
    gender: 'unisex',
    category: 'oversized-tees',
    fit: 'Oversized',
    fabric: '100% Heavyweight Bio-Washed Cotton',
    gsm: 280,
    price: 1199,
    compareAtPrice: 1599,
    badge: 'BESTSELLER',
    isFeatured: true,
    isNewArrival: false,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { XS: 5, S: 9, M: 11, L: 8, XL: 6, XXL: 3 },
    colors: [
      {
        name: 'Obsidian Black',
        hex: '#161615',
        images: ['/images/prod-minimal-black.jpg', '/images/craft-embroidery.jpg'],
      },
      {
        name: 'Deep Olive',
        hex: '#2B4736',
        images: ['/images/prod-olive-tee.jpg', '/images/prod-minimal-black.jpg'],
      },
    ],
    careInstructions: [
      'Machine wash cold gentle cycle inside out',
      'Do not tumble dry',
    ],
    tags: ['minimal', 'monogram', 'unisex', 'heavyweight', 't-shirt'],
    rating: 4.9,
    reviewCount: 214,
    createdAt: '2026-10-02T10:00:00Z',
  },
  {
    id: 'tri-05',
    slug: 'forest-atelier-coord-set',
    name: 'Forest Atelier Co-ord Set',
    subtitle: 'Two-Piece Shirt & Trouser • Gold Edge Piping',
    description:
      'Our flagship Deep Forest Green co-ord silhouette combining an open-collar relaxed overshirt and pleated drawstring trousers, traced with subtle Antique Gold chain-stitch piping.',
    craftStory:
      'Dyed in custom Deep Forest baths and finished with 4 hours of edge hand-embroidery per ensemble.',
    gender: 'men',
    category: 'co-ords',
    fit: 'Relaxed',
    fabric: 'Tencel Twill & Combed Cotton Blend',
    gsm: 220,
    price: 3899,
    compareAtPrice: 4799,
    badge: 'ATELIER',
    isFeatured: true,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 3, M: 4, L: 5, XL: 2 },
    colors: [
      {
        name: 'Deep Forest',
        hex: '#17452F',
        images: ['/images/promo-men.jpg', '/images/prod-zari-jacket.jpg'],
      },
    ],
    careInstructions: ['Dry clean only to preserve drape and gold thread luster'],
    tags: ['coord', 'forest', 'luxury', 'men', 'two-piece'],
    rating: 5.0,
    reviewCount: 41,
    createdAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'tri-06',
    slug: 'zari-collar-structured-overshirt',
    name: 'Zari-Stitch Structured Overshirt',
    subtitle: '340 GSM Cotton Canvas • Handcrafted Collar Detail',
    description:
      'Architectural layering engineered for effortless evening transitions. Structured heavyweight forest canvas with tonal matte buttons and fine antique gold threadwork along the collar point and cuff.',
    craftStory:
      'Designed as an heirloom streetwear outer layer — minimal from afar, unmistakable up close.',
    gender: 'unisex',
    category: 'layers',
    fit: 'Boxy',
    fabric: '100% Brushed Cotton Duck Canvas',
    gsm: 340,
    price: 3299,
    compareAtPrice: 3999,
    badge: 'LIMITED BATCH',
    isFeatured: true,
    isNewArrival: true,
    expressDelivery: false,
    sizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 2, M: 3, L: 2, XL: 2 },
    colors: [
      {
        name: 'Deep Forest',
        hex: '#17452F',
        images: ['/images/prod-zari-jacket.jpg', '/images/craft-embroidery.jpg'],
      },
    ],
    careInstructions: ['Dry clean recommended', 'Spot clean with damp cloth'],
    tags: ['jacket', 'overshirt', 'zari', 'layer', 'unisex'],
    rating: 4.9,
    reviewCount: 53,
    createdAt: '2026-11-29T10:00:00Z',
  },
  {
    id: 'tri-07',
    slug: 'ivory-atelier-womens-coord',
    name: 'Ivory Heritage Women’s Co-ord',
    subtitle: 'Linen-Silk Texture • Embroidered Pocket & Wide Pant',
    description:
      'Fluid Warm Ivory tailoring designed for modern ease. Features a cropped boxy resort shirt with hand-embroidered antique gold motifs and high-waisted flowing trousers.',
    craftStory:
      'Crafted with French seams throughout for an ultra-clean interior finish against the skin.',
    gender: 'women',
    category: 'co-ords',
    fit: 'Relaxed',
    fabric: '70% Breathable Viscose Linen, 30% Cotton',
    gsm: 205,
    price: 3699,
    compareAtPrice: 4499,
    badge: 'ATELIER',
    isFeatured: true,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockBySize: { XS: 4, S: 5, M: 3, L: 4, XL: 2 },
    colors: [
      {
        name: 'Warm Ivory',
        hex: '#F7F3EA',
        images: ['/images/promo-women.jpg', '/images/craft-embroidery.jpg'],
      },
    ],
    careInstructions: ['Dry clean or cold gentle hand wash', 'Steam on low'],
    tags: ['women', 'coord', 'ivory', 'linen', 'resort'],
    rating: 4.9,
    reviewCount: 64,
    createdAt: '2026-12-02T10:00:00Z',
  },
  {
    id: 'tri-08',
    slug: 'sage-botanical-cropped-tee',
    name: 'Sage Botanical Relaxed Tee',
    subtitle: '240 GSM Combed Jersey • Delicate Gold Vine Stitch',
    description:
      'Slightly cropped, boxy-drape women’s essential featuring delicate hand-embroidered botanical leaves along the hem and sleeve cuff.',
    craftStory:
      'Garment-dyed in botanical sage-ivory tones and pre-shrunk for a consistent tailored drape.',
    gender: 'women',
    category: 'oversized-tees',
    fit: 'Boxy',
    fabric: '100% Combed Ring-Spun Cotton',
    gsm: 240,
    price: 1149,
    compareAtPrice: 1499,
    badge: 'NEW DROP',
    isFeatured: false,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L'],
    stockBySize: { XS: 6, S: 7, M: 5, L: 4 },
    colors: [
      {
        name: 'Botanical Sage',
        hex: '#CFD5C4',
        images: ['/images/prod-ivory-floral.jpg', '/images/promo-women.jpg'],
      },
      {
        name: 'Warm Ivory',
        hex: '#F7F3EA',
        images: ['/images/promo-women.jpg', '/images/prod-ivory-floral.jpg'],
      },
    ],
    careInstructions: ['Cold hand wash inside out', 'Do not wring'],
    tags: ['women', 'tee', 'cropped', 'botanical', 'sage'],
    rating: 4.8,
    reviewCount: 49,
    createdAt: '2026-11-26T10:00:00Z',
  },
  {
    id: 'tri-09',
    slug: 'midnight-kashida-street-shirt',
    name: 'Midnight Kashida Street Shirt',
    subtitle: 'Matte Cotton Poplin • Micro Gold Stitch',
    description:
      'Crisp tailored street shirt in deep emerald-black poplin accented by minimalist vertical Kashida-inspired micro stitches at the yoke.',
    craftStory:
      'Translates heritage Kashmiri needle geometry into a sharp, contemporary Calvin-esque silhouette.',
    gender: 'men',
    category: 'embroidered-shirts',
    fit: 'Tailored',
    fabric: '100% Giza Long-Staple Cotton Poplin',
    gsm: 165,
    price: 2399,
    compareAtPrice: 2999,
    badge: 'NEW DROP',
    isFeatured: false,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stockBySize: { S: 5, M: 6, L: 7, XL: 4, XXL: 2 },
    colors: [
      {
        name: 'Midnight Pine',
        hex: '#122E21',
        images: ['/images/prod-zari-jacket.jpg', '/images/prod-street-shirt.jpg'],
      },
    ],
    careInstructions: ['Machine wash cold delicate', 'Hang dry & steam'],
    tags: ['shirt', 'tailored', 'men', 'kashida', 'evening'],
    rating: 4.8,
    reviewCount: 37,
    createdAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 'tri-10',
    slug: 'atelier-pleated-linen-trouser',
    name: 'Atelier Pleated Linen Trouser',
    subtitle: 'Relaxed Tapered Drape • Gold Stitch Coin Pocket',
    description:
      'Double-pleated relaxed trousers crafted in breathable ivory-sand linen cotton, anchored with an interior antique gold monogram waistband tape.',
    craftStory:
      'Tailored in Bengaluru with horn-finish buttons and deep functional welt pockets.',
    gender: 'unisex',
    category: 'bottoms',
    fit: 'Relaxed',
    fabric: '60% Flax Linen, 40% Cotton Twill',
    gsm: 230,
    price: 2499,
    compareAtPrice: 3199,
    badge: 'BESTSELLER',
    isFeatured: false,
    isNewArrival: false,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockBySize: { XS: 3, S: 6, M: 8, L: 5, XL: 3 },
    colors: [
      {
        name: 'Warm Sand',
        hex: '#E4DAC6',
        images: ['/images/promo-women.jpg', '/images/prod-street-shirt.jpg'],
      },
    ],
    careInstructions: ['Cold delicate wash', 'Line dry in shade'],
    tags: ['trousers', 'pants', 'linen', 'unisex', 'tailored'],
    rating: 4.9,
    reviewCount: 68,
    createdAt: '2026-10-29T10:00:00Z',
  },
  {
    id: 'tri-11',
    slug: 'heritage-embossed-atelier-hoodie',
    name: 'Heritage Gold-Stitch Hoodie',
    subtitle: '420 GSM Loopback Terry • Dropped Shoulder',
    description:
      'Heavyweight 420 GSM architectural hoodie in Deep Forest Green with double-layered hood, hidden side-seam pockets, and tonal gold crest embroidery on the cuff and chest.',
    craftStory:
      'Milled specifically for Trisheya’s winter capsule in limited batches of 100 numbered pieces.',
    gender: 'unisex',
    category: 'layers',
    fit: 'Oversized',
    fabric: '100% Heavyweight Loopback Cotton Terry',
    gsm: 420,
    price: 2999,
    compareAtPrice: 3799,
    badge: 'LIMITED BATCH',
    isFeatured: false,
    isNewArrival: true,
    expressDelivery: false,
    sizes: ['S', 'M', 'L', 'XL'],
    stockBySize: { S: 2, M: 4, L: 3, XL: 2 },
    colors: [
      {
        name: 'Deep Forest',
        hex: '#17452F',
        images: ['/images/prod-olive-tee.jpg', '/images/promo-men.jpg'],
      },
    ],
    careInstructions: ['Dry clean or cold gentle wash flat dry'],
    tags: ['hoodie', 'winter', 'layer', 'heavyweight', 'unisex'],
    rating: 5.0,
    reviewCount: 31,
    createdAt: '2026-12-03T10:00:00Z',
  },
  {
    id: 'tri-12',
    slug: 'sculpted-ivory-silk-blend-shirt',
    name: 'Sculpted Ivory Atelier Shirt',
    subtitle: 'Fluid Modal-Silk • Hand-Embroidered Cuff',
    description:
      'An effortless women’s button-down with elongated architectural cuffs adorned in delicate antique gold threadwork and concealed mother-of-pearl plackets.',
    craftStory:
      'Balances boardroom crispness with evening fluidity — designed to be worn tucked or draped open.',
    gender: 'women',
    category: 'embroidered-shirts',
    fit: 'Tailored',
    fabric: '65% Tencel Modal, 35% Mulberry Silk Blend',
    gsm: 150,
    price: 2599,
    compareAtPrice: 3299,
    badge: 'ATELIER',
    isFeatured: false,
    isNewArrival: true,
    expressDelivery: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stockBySize: { XS: 4, S: 5, M: 6, L: 3, XL: 2 },
    colors: [
      {
        name: 'Warm Ivory',
        hex: '#F7F3EA',
        images: ['/images/prod-street-shirt.jpg', '/images/promo-women.jpg'],
      },
    ],
    careInstructions: ['Dry clean recommended', 'Steam gently'],
    tags: ['women', 'shirt', 'silk', 'ivory', 'atelier'],
    rating: 4.9,
    reviewCount: 44,
    createdAt: '2026-11-30T10:00:00Z',
  },
];

export const LOOKBOOKS: Lookbook[] = [
  {
    id: 'look-01',
    slug: 'architectural-street-edit',
    title: 'The Architectural Street Edit',
    subtitle: 'Effortless monochrome tailoring anchored by hand-embroidered texture.',
    occasion: 'Gallery Evening • Urban Studio',
    coverImage: '/images/promo-men.jpg',
    items: [
      { productId: 'tri-06', role: 'Outer Layer' },
      { productId: 'tri-04', role: 'Base Tee' },
      { productId: 'tri-10', role: 'Tailored Trouser' },
    ],
  },
  {
    id: 'look-02',
    slug: 'ivory-heritage-resort',
    title: 'Ivory Heritage Resort',
    subtitle: 'Breathable organic weaves kissed with antique gold botanical stitchwork.',
    occasion: 'Daylight Social • Curated Travel',
    coverImage: '/images/promo-women.jpg',
    items: [
      { productId: 'tri-07', role: 'Co-ord Silhouette' },
      { productId: 'tri-02', role: 'Essential Layer' },
    ],
  },
  {
    id: 'look-03',
    slug: 'forest-atelier-evening',
    title: 'Deep Forest Atelier',
    subtitle: 'Rich botanical greens paired with warm raw cream streetwear staples.',
    occasion: 'Late Dinner • Contemporary Craft',
    coverImage: '/images/prod-zari-jacket.jpg',
    items: [
      { productId: 'tri-05', role: 'Signature Co-ord' },
      { productId: 'tri-03', role: 'Statement Shirt' },
      { productId: 'tri-01', role: 'Oversized Essential' },
    ],
  },
];
