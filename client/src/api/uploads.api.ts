import api from './axios';
import { ApiResponse } from '@habique/shared';

export const uploadsApi = {
  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);

    const res = await api.post<ApiResponse<{ url: string }>>('/uploads/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return res.data.data!.url;
  },
};
