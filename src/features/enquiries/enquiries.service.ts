import { prisma } from '../../config/prisma.js';
import { saveUploadedImage } from '../admin/admin.service.js';

export async function createCustomisationEnquiry(input: {
  name: string;
  email: string;
  phone: string;
  garmentType: string;
  customisationType: string;
  placement: string;
  size: string;
  customText?: string;
  designIdea: string;
  referenceImageDataUrl?: string;
  referenceImageUrl?: string;
}) {
  let storedRefUrl = input.referenceImageUrl?.trim() || null;
  if (input.referenceImageDataUrl && input.referenceImageDataUrl.startsWith('data:image/')) {
    storedRefUrl = saveUploadedImage('custom-ref', input.referenceImageDataUrl);
  }

  return prisma.customisationEnquiry.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      garmentType: input.garmentType,
      customisationType: input.customisationType,
      placement: input.placement,
      size: input.size,
      customText: input.customText?.trim() || null,
      designIdea: input.designIdea.trim(),
      referenceImageUrl: storedRefUrl,
    },
  });
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  return prisma.contactMessage.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone?.trim() || null,
      subject: input.subject.trim(),
      message: input.message.trim(),
    },
  });
}
