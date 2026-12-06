import { Router } from 'express';
import { getLookbooksList } from './lookbooks.controller.js';

const router = Router();

router.get('/', getLookbooksList);

export default router;
