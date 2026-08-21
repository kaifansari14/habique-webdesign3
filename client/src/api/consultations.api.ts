import api from './axios';
import { IConsultation, ApiResponse } from '@habique/shared';

export const consultationsApi = {
  request: async (data: Partial<IConsultation>) => {
    const res = await api.post<ApiResponse<IConsultation>>('/consultations', data);
    return res.data;
  },

  getAll: async (status?: string) => {
    const res = await api.get<ApiResponse<IConsultation[]>>('/consultations', { params: { status } });
    return res.data.data || [];
  },

  updateStatus: async (id: string, status: string, notes?: string) => {
    const res = await api.patch<ApiResponse<IConsultation>>(`/consultations/${id}`, { status, notes });
    return res.data.data!;
  },
};
