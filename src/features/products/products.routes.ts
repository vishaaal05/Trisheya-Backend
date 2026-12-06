import { Router } from 'express';
import {
  checkPincodeServiceability,
  getProductDetail,
  getProducts,
} from './products.controller.js';

const router = Router();

router.get('/', getProducts);
router.get('/serviceability/:pincode', checkPincodeServiceability);
router.get('/:slug', getProductDetail);

export default router;
