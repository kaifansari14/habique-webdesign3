import api from './axios';
import { IService, IProject, ApiResponse } from '@habique/shared';

export const servicesApi = {
  getAll: async () => {
    const res = await api.get<ApiResponse<IService[]>>('/services');
    return res.data.data || [];
  },

  getBySlug: async (slug: string) => {
    const res = await api.get<ApiResponse<{ service: IService; relatedProjects: IProject[] }>>(`/services/${slug}`);
    return res.data.data!;
  },

  create: async (data: Partial<IService>) => {
    const res = await api.post<ApiResponse<IService>>('/services', data);
    return res.data.data!;
  },

  update: async (id: string, data: Partial<IService>) => {
    const res = await api.patch<ApiResponse<IService>>(`/services/${id}`, data);
    return res.data.data!;
  },

  delete: async (id: string) => {
    const res = await api.delete<ApiResponse>(`/services/${id}`);
    return res.data;
  },
};
