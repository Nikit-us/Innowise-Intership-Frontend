import { API_BASE_URL } from './config';
import { getAccessToken } from '../utils/auth';

export const request = async <T = any>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const token = getAccessToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      let errorMessage = `Error: ${response.status}`;
      try {
        const errorBody = await response.json();
        errorMessage = errorBody.message || JSON.stringify(errorBody);
      } catch {
        const text = await response.text();
        if (text) errorMessage = text;
      }
      
      const error: any = new Error(errorMessage);
      error.status = response.status;
      throw error;
    }

    if (response.status === 204) {
      return null as T;
    }

    return response.json();
  } catch (error) {
    throw error;
  }
};