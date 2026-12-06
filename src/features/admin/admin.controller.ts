import { Request, Response } from 'express';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import {
  createProductSchema,
  createPromoSchema,
  updateOrderStatusSchema,
  updateProductSchema,
  uploadImageSchema,
} from './admin.schema.js';
import {
  createProduct,
  createPromo,
  deleteProduct,
  getDashboardStats,
  listAdminOrders,
  listAdminProducts,
  listPromos,
  saveUploadedImage,
  togglePromo,
  updateOrderStatus,
  updateProduct,
} from './admin.service.js';

export const getStats = asyncHandler(async (_req: Request, res: Response) => {
  const stats = await getDashboardStats();
  res.json({ success: true, ...stats });
});

export const getProductsAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const products = await listAdminProducts();
  res.json({ success: true, products });
});

export const createProductAdmin = asyncHandler(async (req: Request, res: Response) => {
  const body = createProductSchema.parse(req.body);
  const product = await createProduct(body);
  res.status(201).json({ success: true, product });
});

export const updateProductAdmin = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const body = updateProductSchema.parse(req.body);
  const product = await updateProduct(id, body);
  res.json({ success: true, product });
});

export const deleteProductAdmin = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const result = await deleteProduct(id);
  res.json({ success: true, ...result });
});

export const getOrdersAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const orders = await listAdminOrders();
  res.json({ success: true, orders });
});

export const patchOrderStatusAdmin = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const { status } = updateOrderStatusSchema.parse(req.body);
  const order = await updateOrderStatus(id, status);
  res.json({ success: true, order });
});

export const getPromosAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const promos = await listPromos();
  res.json({ success: true, promos });
});

export const createPromoAdmin = asyncHandler(async (req: Request, res: Response) => {
  const body = createPromoSchema.parse(req.body);
  const promo = await createPromo(body);
  res.status(201).json({ success: true, promo });
});

export const togglePromoAdmin = asyncHandler(async (req: Request, res: Response) => {
  const id = String(req.params.id || '');
  const promo = await togglePromo(id);
  res.json({ success: true, promo });
});

export const uploadProductImageAdmin = asyncHandler(async (req: Request, res: Response) => {
  const { filename, dataUrl } = uploadImageSchema.parse(req.body);
  const url = saveUploadedImage(filename, dataUrl);
  res.status(201).json({ success: true, url });
});
