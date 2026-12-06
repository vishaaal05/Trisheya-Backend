import { Router } from 'express';
import { protect } from '../../shared/middleware/auth.middleware.js';
import { getMe, login, register, toggleWishlist } from './auth.controller.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/wishlist', protect, toggleWishlist);

export default router;
