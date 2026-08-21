import api from './axios';
import { ISiteSettings, ApiResponse } from '@habique/shared';

export const settingsApi = {
  getSettings: async (): Promise<ISiteSettings> => {
    const res = await api.get<ApiResponse<ISiteSettings>>('/settings');
    return res.data.data!;
  },

  updateSettings: async (data: Partial<ISiteSettings>): Promise<ISiteSettings> => {
    const res = await api.patch<ApiResponse<ISiteSettings>>('/settings', data);
    return res.data.data!;
  },
};
