export interface User {
  id: number;
  name: string;
  surname: string;
  birthDate: string;
  email: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export enum OrderStatus {
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface OrderItem {
  id: number;
  itemId: number;
  quantity: number;
}

export interface Order {
  id: number;
  userId: number;
  orderStatus: OrderStatus;
  creationDate: string;
  userInfo: User;
  orderItems: OrderItem[];
}

export interface Payment {
  id: string;
  orderId: number;
  userId: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  date: string;
  paymentAmount: number;
}

export interface CreateOrderRequest {
  email: string;
  orderItems: { itemId: number; quantity: number }[];
}

export interface CreatePaymentRequest {
  orderId: number;
  userId: number;
  paymentAmount: number;
}

export interface LoginRequestDto {
  login?: string;
  password?: string;
}

export interface RegistrationDto {
  name: string;
  surname: string;
  birthDate: string;
  email: string;
  login: string;
  password: string;
}