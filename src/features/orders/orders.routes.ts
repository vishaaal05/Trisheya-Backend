import { Router } from 'express';
import { optionalAuth, protect } from '../../shared/middleware/auth.middleware.js';
import {
  applyPromo,
  getMyOrders,
  placeOrder,
  trackOrder,
} from './orders.controller.js';

const router = Router();

router.post('/promo', applyPromo);
router.post('/', optionalAuth, placeOrder);
router.get('/my', protect, getMyOrders);
router.get('/track/:orderNumber', trackOrder);

export default router;
