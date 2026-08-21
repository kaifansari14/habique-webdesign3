import api from './axios';
import { IAIGeneration, ApiResponse } from '@habique/shared';

export interface GenerateConceptInput {
  inputImage: string;
  roomType: string;
  style: string;
  colourPreference: string;
  prompt?: string;
}

export interface GenerateConceptOutput {
  generationId: string;
  resultImage: string;
  enhancedPrompt: string;
  designNotes: string[];
  recommendedMaterials: string[];
  status: string;
}

export const aiApi = {
  generate: async (data: GenerateConceptInput): Promise<GenerateConceptOutput> => {
    const res = await api.post<ApiResponse<GenerateConceptOutput>>('/ai/generations', data);
    return res.data.data!;
  },

  getStatus: async (id: string): Promise<IAIGeneration> => {
    const res = await api.get<ApiResponse<IAIGeneration>>(`/ai/generations/${id}`);
    return res.data.data!;
  },

  getAll: async (params?: { page?: number; limit?: number }) => {
    const res = await api.get<ApiResponse<IAIGeneration[]>>('/ai/generations', { params });
    return res.data;
  },
};
