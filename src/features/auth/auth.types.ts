export interface PublicUserDto {
  id: string;
  name: string;
  email: string;
  phone?: string;
  wishlist: string[];
  createdAt: string;
}
