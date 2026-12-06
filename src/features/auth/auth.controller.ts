import { Response } from 'express';
import { AuthenticatedRequest } from '../../shared/middleware/auth.middleware.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { loginSchema, registerSchema, wishlistToggleSchema } from './auth.schema.js';
import {
  getUserProfile,
  loginUser,
  registerUser,
  toggleUserWishlist,
} from './auth.service.js';

export const register = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const body = registerSchema.parse(req.body);
  const result = await registerUser(body);
  res.status(201).json({ success: true, ...result });
});

export const login = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const body = loginSchema.parse(req.body);
  const result = await loginUser(body);
  res.json({ success: true, ...result });
});

export const getMe = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const user = await getUserProfile(req.userId!);
  res.json({ success: true, user });
});

export const toggleWishlist = asyncHandler(
  async (req: AuthenticatedRequest, res: Response) => {
    const { productId } = wishlistToggleSchema.parse(req.body);
    const user = await toggleUserWishlist(req.userId!, productId);
    res.json({ success: true, user });
  }
);
