import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/utils/AppError.js';
import { PublicUserDto } from './auth.types.js';

type UserWithWishlist = Prisma.UserGetPayload<{
  include: { wishlistItems: { select: { productId: true } } };
}>;

function mapUserToDto(user: UserWithWishlist): PublicUserDto {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone ?? undefined,
    role: user.role,
    wishlist: user.wishlistItems.map((w) => w.productId),
    createdAt: user.createdAt.toISOString(),
  };
}

function signToken(userId: string): string {
  return jwt.sign({ userId }, env.jwtSecret, { expiresIn: '7d' });
}

export async function registerUser(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const newUser = await prisma.user.create({
    data: {
      name: input.name.trim(),
      email: normalizedEmail,
      phone: input.phone?.trim() || null,
      passwordHash,
    },
    include: {
      wishlistItems: { select: { productId: true } },
    },
  });

  return {
    token: signToken(newUser.id),
    user: mapUserToDto(newUser),
  };
}

export async function loginUser(input: { email: string; password: string }) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    include: { wishlistItems: { select: { productId: true } } },
  });

  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) {
    throw new AppError('Invalid email or password.', 401);
  }

  return {
    token: signToken(user.id),
    user: mapUserToDto(user),
  };
}

export async function getUserProfile(userId: string): Promise<PublicUserDto> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { wishlistItems: { select: { productId: true } } },
  });

  if (!user) {
    throw new AppError('User not found.', 404);
  }
  return mapUserToDto(user);
}

export async function toggleUserWishlist(
  userId: string,
  productId: string
): Promise<PublicUserDto> {
  const existing = await prisma.wishlistItem.findUnique({
    where: {
      userId_productId: { userId, productId },
    },
  });

  if (existing) {
    await prisma.wishlistItem.delete({
      where: { id: existing.id },
    });
  } else {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new AppError('Product not found.', 404);
    }
    await prisma.wishlistItem.create({
      data: { userId, productId },
    });
  }

  return getUserProfile(userId);
}
