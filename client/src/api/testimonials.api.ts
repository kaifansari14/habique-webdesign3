import api from './axios';
import { ITestimonial, ApiResponse } from '@habique/shared';

export const testimonialsApi = {
  getAll: async () => {
    const res = await api.get<ApiResponse<ITestimonial[]>>('/testimonials');
    return res.data.data || [];
  },

  create: async (data: Partial<ITestimonial>) => {
    const res = await api.post<ApiResponse<ITestimonial>>('/testimonials', data);
    return res.data.data!;
  },

  update: async (id: string, data: Partial<ITestimonial>) => {
    const res = await api.patch<ApiResponse<ITestimonial>>(`/testimonials/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string) => {
    const res = await api.delete<ApiResponse>(`/testimonials/${id}`);
    return res.data;
  },
};
