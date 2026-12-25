import { Router } from 'express';
import {
  checkPincodeServiceability,
  getProductDetail,
  getProducts,
  postProductReview,
} from './products.controller.js';

const router = Router();

router.get('/', getProducts);
router.get('/serviceability/:pincode', checkPincodeServiceability);
router.get('/:slug', getProductDetail);
router.post('/:slug/reviews', postProductReview);

export default router;
