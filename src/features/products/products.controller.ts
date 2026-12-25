import { Request, Response } from 'express';
import { AppError } from '../../shared/utils/AppError.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { createReviewSchema, productQuerySchema } from './products.schema.js';
import {
  addProductReview,
  estimateDeliveryByPincode,
  getProductBySlug,
  listProducts,
} from './products.service.js';

export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  const parsed = productQuerySchema.parse(req.query);
  const data = await listProducts(parsed);
  res.json({ success: true, ...data });
});

export const getProductDetail = asyncHandler(async (req: Request, res: Response) => {
  const slug = String(req.params.slug || '');
  const data = await getProductBySlug(slug);
  res.json({ success: true, ...data });
});

export const postProductReview = asyncHandler(async (req: Request, res: Response) => {
  const slug = String(req.params.slug || '');
  const body = createReviewSchema.parse(req.body);
  const review = await addProductReview(slug, body);
  res.status(201).json({ success: true, review });
});

export const checkPincodeServiceability = asyncHandler(
  async (req: Request, res: Response) => {
    const pincode = String(req.params.pincode || '').trim();
    if (!/^\d{6}$/.test(pincode)) {
      throw new AppError('Please enter a valid 6-digit Indian pincode.', 400);
    }
    const estimate = estimateDeliveryByPincode(pincode);
    res.json({ success: true, ...estimate });
  }
);
