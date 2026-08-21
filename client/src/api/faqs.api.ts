import api from './axios';
import { IFAQ, ApiResponse } from '@habique/shared';

export const faqsApi = {
  getAll: async (category?: string) => {
    const res = await api.get<ApiResponse<IFAQ[]>>('/faqs', { params: { category } });
    return res.data.data || [];
  },

  create: async (data: Partial<IFAQ>) => {
    const res = await api.post<ApiResponse<IFAQ>>('/faqs', data);
    return res.data.data!;
  },

  update: async (id: string, data: Partial<IFAQ>) => {
    const res = await api.patch<ApiResponse<IFAQ>>(`/faqs/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string) => {
    const res = await api.delete<ApiResponse>(`/faqs/${id}`);
    return res.data;
  },
};
