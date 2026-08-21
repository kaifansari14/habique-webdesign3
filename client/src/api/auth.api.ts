import api from './axios';
import { IUser, AuthResponse, ApiResponse } from '@habique/shared';

export const authApi = {
  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
    return res.data.data!;
  },

  me: async (): Promise<IUser> => {
    const res = await api.get<ApiResponse<{ user: IUser }>>('/auth/me');
    return res.data.data!.user;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
  },

  register: async (userData: { name: string; email: string; password: string; role?: string }): Promise<AuthResponse> => {
    const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', userData);
    return res.data.data!;
  },
};
