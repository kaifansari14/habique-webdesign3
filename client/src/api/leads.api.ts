import api from './axios';
import { ILead, ApiResponse } from '@habique/shared';

export const leadsApi = {
  create: async (data: Partial<ILead>) => {
    const res = await api.post<ApiResponse<ILead>>('/leads', data);
    return res.data;
  },

  getAll: async (params?: { status?: string; source?: string; search?: string; page?: number; limit?: number }) => {
    const res = await api.get<ApiResponse<ILead[]> & { stats: Array<{ _id: string; count: number }> }>('/leads', { params });
    return res.data;
  },

  getById: async (id: string) => {
    const res = await api.get<ApiResponse<ILead>>(`/leads/${id}`);
    return res.data.data!;
  },

  updateStatus: async (id: string, status: string, assignedTo?: string) => {
    const res = await api.patch<ApiResponse<ILead>>(`/leads/${id}`, { status, assignedTo });
    return res.data.data!;
  },

  addNote: async (id: string, note: string) => {
    const res = await api.post<ApiResponse<ILead>>(`/leads/${id}/notes`, { note });
    return res.data.data!;
  },

  delete: async (id: string) => {
    const res = await api.delete<ApiResponse>(`/leads/${id}`);
    return res.data;
  },

  exportCSV: async () => {
    const res = await api.get('/leads/export', { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `habique-leads-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};
