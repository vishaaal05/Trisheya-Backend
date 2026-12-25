import { Router } from 'express';
import { submitContact, submitCustomisation } from './enquiries.controller.js';

const router = Router();

router.post('/customise', submitCustomisation);
router.post('/contact', submitContact);

export default router;
