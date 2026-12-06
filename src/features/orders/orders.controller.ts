import { Response } from 'express';
import { AuthenticatedRequest } from '../../shared/middleware/auth.middleware.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { applyPromoSchema, createOrderSchema } from './orders.schema.js';
import {
  createOrder,
  getOrderByNumber,
  getOrdersForUser,
  validatePromoCode,
} from './orders.service.js';

export const applyPromo = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const { code, subtotal } = applyPromoSchema.parse(req.body);
  const promo = await validatePromoCode(code, subtotal);
  res.json({ success: true, promo });
});

export const placeOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const body = createOrderSchema.parse(req.body);
  const order = await createOrder({
    ...body,
    userId: req.userId,
  });
  res.status(201).json({ success: true, order });
});

export const getMyOrders = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const orders = await getOrdersForUser(req.userId!);
  res.json({ success: true, orders });
});

export const trackOrder = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const order = await getOrderByNumber(String(req.params.orderNumber || ''));
  res.json({ success: true, order });
});
