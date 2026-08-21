import React, { useEffect } from 'react';
import { AIStudioVisualizer } from '../../components/ai/AIStudioVisualizer';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { updatePageSEO } from '../../utils/seo';

export const AIStudioPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO({
      title: 'AI Design Studio — Visualise Your Space',
      description: 'Upload your room photograph and visualize instant architectural concepts across Japandi, Modern, Minimalist, and Luxury aesthetics.',
    });
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Spatial Intelligence"
        title="Visualise Your Space"
        subtitle="Upload a photograph of your existing space to explore tailored aesthetic concepts, lighting variations, and tactile material palettes in real time."
        align="center"
      />

      <div className="mt-12">
        <AIStudioVisualizer />
      </div>
    </div>
  );
};
