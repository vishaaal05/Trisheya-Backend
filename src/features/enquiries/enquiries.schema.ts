import { z } from 'zod';

export const customisationEnquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().regex(/^\d{10}$/, 'Enter a valid 10-digit WhatsApp / mobile number'),
  garmentType: z.enum([
    'Oversized Tee',
    'Regular / Slim Fit Tee',
    'Embroidered Shirt',
    'Co-ord Set',
    'Overshirt / Layer',
  ]),
  customisationType: z.enum([
    'Machine Embroidery',
    'Precision Print',
    'Monogram Initials',
    'Print + Embroidery Combo',
  ]),
  placement: z.enum(['Left Chest', 'Center Chest', 'Full Back', 'Sleeve / Cuff', 'Collar']),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']),
  customText: z.string().max(120).optional(),
  designIdea: z.string().min(10, 'Describe your design idea in at least 10 characters'),
  referenceImageDataUrl: z.string().optional(),
  referenceImageUrl: z.string().optional(),
});

export const contactMessageSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
