import { DeliverySpeed, PaymentMethod, SizeOption } from '@prisma/client';

export interface ShippingAddressDto {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItemInputDto {
  productId: string;
  size: SizeOption;
  colorName: string;
  quantity: number;
}

export interface CreateOrderInput {
  userId?: string;
  items: OrderItemInputDto[];
  shippingAddress: ShippingAddressDto;
  paymentMethod: PaymentMethod;
  deliverySpeed: DeliverySpeed;
  promoCode?: string;
}
