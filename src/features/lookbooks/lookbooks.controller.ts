import { Request, Response } from 'express';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { getLookbooks } from './lookbooks.service.js';

export const getLookbooksList = asyncHandler(async (_req: Request, res: Response) => {
  const lookbooks = await getLookbooks();
  res.json({ success: true, lookbooks });
});
