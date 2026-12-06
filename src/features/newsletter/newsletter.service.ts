import { prisma } from '../../config/prisma.js';

export async function subscribeToNewsletter(email: string) {
  const normalized = email.trim().toLowerCase();

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalized },
  });

  if (!existing) {
    await prisma.newsletterSubscriber.create({
      data: { email: normalized },
    });
  }

  return {
    alreadySubscribed: Boolean(existing),
    message: existing
      ? 'You are already part of the Trisheya Atelier list. Use WELCOME10 for 10% off.'
      : 'Welcome to the Trisheya Atelier. Use code WELCOME10 for 10% off your first piece.',
    promoCode: 'WELCOME10',
  };
}
