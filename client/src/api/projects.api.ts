import api from './axios';
import { IProject, ApiResponse } from '@habique/shared';

export const projectsApi = {
  getAll: async (params?: { category?: string; search?: string; featured?: boolean; page?: number; limit?: number }) => {
    const res = await api.get<ApiResponse<IProject[]>>('/projects', { params });
    return res.data;
  },

  getBySlug: async (slug: string) => {
    const res = await api.get<ApiResponse<{ project: IProject; related: IProject[] }>>(`/projects/${slug}`);
    return res.data.data!;
  },

  create: async (data: Partial<IProject>) => {
    const res = await api.post<ApiResponse<IProject>>('/projects', data);
    return res.data.data!;
  },

  update: async (id: string, data: Partial<IProject>) => {
    const res = await api.patch<ApiResponse<IProject>>(`/projects/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string) => {
    const res = await api.delete<ApiResponse>(`/projects/${id}`);
    return res.data;
  },
};
