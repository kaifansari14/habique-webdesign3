import { AIRoomType, AIStyle, AIColourPreference } from '@habique/shared';

export interface AIGenerationInput {
  inputImage: string;
  roomType: AIRoomType;
  style: AIStyle;
  colourPreference: AIColourPreference;
  prompt?: string;
}

export interface AIGenerationResult {
  resultImage: string;
  enhancedPrompt: string;
  designNotes: string[];
  recommendedMaterials: string[];
}

export interface IAIProvider {
  name: string;
  generateInteriorConcept(input: AIGenerationInput): Promise<AIGenerationResult>;
  getGenerationStatus?(id: string): Promise<{ status: string; progress?: number }>;
  handleGenerationError(error: unknown): string;
}
