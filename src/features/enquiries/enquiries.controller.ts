import { Request, Response } from 'express';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { contactMessageSchema, customisationEnquirySchema } from './enquiries.schema.js';
import { createContactMessage, createCustomisationEnquiry } from './enquiries.service.js';

export const submitCustomisation = asyncHandler(async (req: Request, res: Response) => {
  const body = customisationEnquirySchema.parse(req.body);
  const enquiry = await createCustomisationEnquiry(body);
  res.status(201).json({
    success: true,
    enquiry,
    message:
      'Thank you! Our atelier team will review your customisation idea and connect on WhatsApp/Email within 24 hours.',
  });
});

export const submitContact = asyncHandler(async (req: Request, res: Response) => {
  const body = contactMessageSchema.parse(req.body);
  const contact = await createContactMessage(body);
  res.status(201).json({
    success: true,
    contact,
    message: 'Message received. Our founders & concierge team will reply shortly.',
  });
});
