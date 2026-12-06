import { UserRole } from '@prisma/client';

export interface PublicUserDto {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  wishlist: string[];
  createdAt: string;
}
