import { IAIProvider, AIGenerationInput, AIGenerationResult } from './AIProvider.interface.js';
import { MockAIProvider } from './MockAIProvider.js';

export class OpenAIProvider implements IAIProvider {
  name = 'OpenAI DALL-E 3';
  private apiKey: string;
  private fallback: MockAIProvider;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.fallback = new MockAIProvider();
  }

  async generateInteriorConcept(input: AIGenerationInput): Promise<AIGenerationResult> {
    if (!this.apiKey) {
      return this.fallback.generateInteriorConcept(input);
    }

    try {
      const prompt = `Editorial architectural photography of a luxury ${input.roomType} designed in ${input.style} style with ${input.colourPreference} color palette, natural daylighting, high-end materials, museum quality finish. ${input.prompt || ''}`;

      const res = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt,
          n: 1,
          size: '1024x1024',
          quality: 'hd',
        }),
      });

      if (!res.ok) {
        throw new Error(`OpenAI API error: ${res.statusText}`);
      }

      const data = (await res.json()) as any;
      if (data.data && data.data[0]?.url) {
        return {
          resultImage: data.data[0].url,
          enhancedPrompt: data.data[0].revised_prompt || prompt,
          designNotes: [
            `Photorealistic volumetric composition generated via OpenAI DALL-E 3.`,
            `Balanced ${input.style} aesthetics with ${input.colourPreference} tones.`,
          ],
          recommendedMaterials: ['Custom Millwork', 'Fluted Stone Wall Panels', 'Brushed Brass Trims'],
        };
      }

      return this.fallback.generateInteriorConcept(input);
    } catch (error) {
      console.warn('OpenAI generation failed, falling back:', error);
      return this.fallback.generateInteriorConcept(input);
    }
  }

  handleGenerationError(error: unknown): string {
    return this.fallback.handleGenerationError(error);
  }
}
