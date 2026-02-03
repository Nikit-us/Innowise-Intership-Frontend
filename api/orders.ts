import { request } from './client';
import { CreateOrderRequest, Order, OrderStatus } from '../types';

export const ordersApi = {
  create: (data: CreateOrderRequest) => request<Order>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  search: (statuses: string) => request<Order[]>(`/api/orders/search?statuses=${statuses}`),
  getById: (id: number) => request<Order>(`/api/orders/${id}`),
  
  cancel: (id: number) => request<Order>(`/api/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ orderStatus: OrderStatus.CANCELLED }),
  }),
  
  delete: (id: number) => request<void>(`/api/orders/${id}`, {
    method: 'DELETE',
  }),
};