import { IAIProvider } from './AIProvider.interface.js';
import { MockAIProvider } from './MockAIProvider.js';
import { GeminiAIProvider } from './GeminiAIProvider.js';
import { OpenAIProvider } from './OpenAIProvider.js';
import { ENV } from '../../config/env.js';

export class AIProviderFactory {
  private static instance: IAIProvider | null = null;

  public static getProvider(): IAIProvider {
    if (!this.instance) {
      const providerType = ENV.AI_PROVIDER.toLowerCase();

      switch (providerType) {
        case 'gemini':
          this.instance = new GeminiAIProvider(ENV.AI_API_KEY);
          break;
        case 'openai':
          this.instance = new OpenAIProvider(ENV.AI_API_KEY);
          break;
        case 'mock':
        default:
          this.instance = new MockAIProvider();
          break;
      }
      console.log(`🤖 AI Provider initialized: [${this.instance.name}]`);
    }
    return this.instance;
  }
}
