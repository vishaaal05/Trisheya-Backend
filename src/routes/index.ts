import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import adminRoutes from '../features/admin/admin.routes.js';
import authRoutes from '../features/auth/auth.routes.js';
import enquiriesRoutes from '../features/enquiries/enquiries.routes.js';
import lookbooksRoutes from '../features/lookbooks/lookbooks.routes.js';
import newsletterRoutes from '../features/newsletter/newsletter.routes.js';
import ordersRoutes from '../features/orders/orders.routes.js';
import productsRoutes from '../features/products/products.routes.js';

const router = Router();

router.get('/health', async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({
    success: true,
    brand: 'Trisheya',
    database: 'postgresql',
    status: 'operational',
    timestamp: new Date().toISOString(),
  });
});

// Feature-sliced route registration
router.use('/admin', adminRoutes);
router.use('/products/lookbooks', lookbooksRoutes);
router.use('/lookbooks', lookbooksRoutes);
router.use('/products', productsRoutes);
router.use('/auth', authRoutes);
router.use('/orders', ordersRoutes);
router.use('/newsletter', newsletterRoutes);
router.use('/enquiries', enquiriesRoutes);

export default router;
