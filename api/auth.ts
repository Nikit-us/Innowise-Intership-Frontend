import { request } from './client';
import { LoginRequestDto, RegistrationDto, AuthResponse } from '../types';

export const authApi = {
  login: (data: LoginRequestDto) => request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  register: (data: RegistrationDto) => request<any>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};