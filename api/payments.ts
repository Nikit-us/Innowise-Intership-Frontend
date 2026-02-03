import { request } from './client';
import { CreatePaymentRequest, Payment } from '../types';

export const paymentsApi = {
  create: (data: CreatePaymentRequest) => request<Payment>('/api/payments', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  getByUserId: (userId: number) => request<Payment[]>(`/api/payments?userId=${userId}`),
};