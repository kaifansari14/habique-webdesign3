import { IAIProvider, AIGenerationInput, AIGenerationResult } from './AIProvider.interface.js';

// Curated architectural renderings organized by style & room
const CURATED_CONCEPTS: Record<string, string[]> = {
  'Modern-Living Room': [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
  ],
  'Modern-Bedroom': [
    'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1600&auto=format&fit=crop',
  ],
  'Minimal-Living Room': [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
  ],
  'Japandi-Living Room': [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop',
  ],
  'Luxury-Living Room': [
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop',
  ],
  'Contemporary-Kitchen': [
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?q=80&w=1600&auto=format&fit=crop',
  ],
  'Modern-Kitchen': [
    'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop',
  ],
  'Luxury-Bathroom': [
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1600&auto=format&fit=crop',
  ],
  'Minimal-Office': [
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1600&auto=format&fit=crop',
  ],
};

const DEFAULT_FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop',
];

export class MockAIProvider implements IAIProvider {
  name = 'Mock AI Studio Provider';

  async generateInteriorConcept(input: AIGenerationInput): Promise<AIGenerationResult> {
    // Simulate real AI processing latency for authentic UX
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const key = `${input.style}-${input.roomType}`;
    const candidates = CURATED_CONCEPTS[key] || DEFAULT_FALLBACK_IMAGES;
    const chosenImage = candidates[Math.floor(Math.random() * candidates.length)];

    const enhancedPrompt = `Habique Studio Architectural Visualization: ${input.style} design for ${input.roomType} rendered with ${input.colourPreference} tones, indirect recessed warm architectural lighting, fluted natural textures, monolithic proportions, and bespoke joinery. ${input.prompt ? `Custom brief: ${input.prompt}` : ''}`;

    return {
      resultImage: chosenImage,
      enhancedPrompt,
      designNotes: [
        `Optimized spatial flow emphasizing natural light ingress and proportioned focal zones.`,
        `Selected ${input.colourPreference} palette creating warm tactile transitions between wall surfaces and bespoke furniture.`,
        `Integrated custom millwork with hidden shadow-gap profiles for a seamless architectural silhouette.`,
      ],
      recommendedMaterials: [
        'Fumed White Oak Millwork',
        'Honed Travertine / Roman Stone',
        'Brushed Champagne Brass Accents',
        'Micro-cement & Breathable Lime Wash',
      ],
    };
  }

  handleGenerationError(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    return 'An unexpected error occurred during AI concept visualization.';
  }
}
