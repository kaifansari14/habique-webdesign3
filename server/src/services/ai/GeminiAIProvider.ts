import { IAIProvider, AIGenerationInput, AIGenerationResult } from './AIProvider.interface.js';
import { MockAIProvider } from './MockAIProvider.js';

export class GeminiAIProvider implements IAIProvider {
  name = 'Google Gemini Vision & Imagen';
  private apiKey: string;
  private fallback: MockAIProvider;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.fallback = new MockAIProvider();
  }

  async generateInteriorConcept(input: AIGenerationInput): Promise<AIGenerationResult> {
    if (!this.apiKey || this.apiKey.trim() === '') {
      console.log('Gemini API key missing. Falling back to architectural concept mock engine.');
      return this.fallback.generateInteriorConcept(input);
    }

    try {
      // Prompt construction for Gemini Imagen 3 / Vision
      const prompt = `Hyper-realistic luxury architectural interior design photograph of a ${input.roomType}, ${input.style} style, ${input.colourPreference} color scheme, natural daylight, photorealistic 8k, architectural digest editorial style. ${input.prompt || ''}`;

      // Call Google Gemini REST endpoint
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt }],
            parameters: { sampleCount: 1, aspectRatio: '4:3' },
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;
      if (data.predictions && data.predictions[0]?.bytesBase64Encoded) {
        const imageBase64 = `data:image/jpeg;base64,${data.predictions[0].bytesBase64Encoded}`;
        return {
          resultImage: imageBase64,
          enhancedPrompt: prompt,
          designNotes: [
            `Concept generated via Gemini Imagen 3 architectural diffusion.`,
            `Applied ${input.style} zoning with ${input.colourPreference} accents.`,
          ],
          recommendedMaterials: ['Bespoke Timber Joinery', 'Natural Stone Slabs', 'Architectural Glazing'],
        };
      }

      return this.fallback.generateInteriorConcept(input);
    } catch (error) {
      console.warn('Gemini generation failed, falling back to curated concept:', error);
      return this.fallback.generateInteriorConcept(input);
    }
  }

  handleGenerationError(error: unknown): string {
    return this.fallback.handleGenerationError(error);
  }
}
