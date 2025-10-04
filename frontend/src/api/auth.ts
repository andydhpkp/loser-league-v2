import apiClient from './client';
import { AuthResponse, LoginCredentials, RegisterData, User } from '../types';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/users/login', credentials);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/users/register', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/users/logout');
  },

  getLoggedInUser: async (): Promise<User> => {
    const response = await apiClient.get<User>('/users/logged');
    return response.data;
  },

  resetPassword: async (email: string, newPassword: string, newUsername?: string): Promise<void> => {
    await apiClient.post('/users/reset-password', {
      email,
      newPassword,
      newUsername,
    });
  },
};
