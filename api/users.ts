import { request } from './client';
import { User } from '../types';

export const usersApi = {
  searchByEmail: (email: string) => request<User>(`/api/users/search?email=${email}`),
  getProfile: (id: number) => request<User>(`/api/users/${id}`),
};