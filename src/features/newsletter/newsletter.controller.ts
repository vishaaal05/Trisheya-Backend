import { Request, Response } from 'express';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { subscribeNewsletterSchema } from './newsletter.schema.js';
import { subscribeToNewsletter } from './newsletter.service.js';

export const subscribeNewsletter = asyncHandler(async (req: Request, res: Response) => {
  const { email } = subscribeNewsletterSchema.parse(req.body);
  const result = await subscribeToNewsletter(email);

  res.status(result.alreadySubscribed ? 200 : 201).json({
    success: true,
    message: result.message,
    promoCode: result.promoCode,
  });
});
