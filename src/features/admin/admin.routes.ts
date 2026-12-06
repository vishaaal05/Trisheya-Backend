import { Router } from 'express';
import { protect, requireAdmin } from '../../shared/middleware/auth.middleware.js';
import {
  createProductAdmin,
  createPromoAdmin,
  deleteProductAdmin,
  getOrdersAdmin,
  getProductsAdmin,
  getPromosAdmin,
  getStats,
  patchOrderStatusAdmin,
  togglePromoAdmin,
  updateProductAdmin,
  uploadProductImageAdmin,
} from './admin.controller.js';

const router = Router();

router.use(protect, requireAdmin);

router.get('/stats', getStats);

router.get('/products', getProductsAdmin);
router.post('/products', createProductAdmin);
router.patch('/products/:id', updateProductAdmin);
router.delete('/products/:id', deleteProductAdmin);

router.post('/upload', uploadProductImageAdmin);

router.get('/orders', getOrdersAdmin);
router.patch('/orders/:id/status', patchOrderStatusAdmin);

router.get('/promos', getPromosAdmin);
router.post('/promos', createPromoAdmin);
router.patch('/promos/:id/toggle', togglePromoAdmin);

export default router;
