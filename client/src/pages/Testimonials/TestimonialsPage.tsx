import React, { useState, useEffect } from 'react';
import { testimonialsApi } from '../../api/testimonials.api';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ITestimonial } from '@habique/shared';
import { Loader2 } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const TestimonialsPage: React.FC = () => {
  const [testimonials, setTestimonials] = useState<ITestimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    updatePageSEO({
      title: 'Client Stories & Commission Testimonials',
      description: 'Read first-hand accounts from patrons and homeowners who collaborated with Habique Architecture.',
    });

    const fetchTestimonials = async () => {
      try {
        const data = await testimonialsApi.getAll();
        setTestimonials(data);
      } catch (err) {
        console.error('Failed to load testimonials:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Patron Perspectives"
        title="Client Stories & Reflections"
        subtitle="Genuine experiences shared by homeowners, estate developers, and atelier founders who entrusted their spaces to Habique."
      />

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading client reflections...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item._id || item.clientName}
              className="bg-[#EBE7DF]/70 p-8 rounded-sm border border-[#171717]/8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#A58B68] mb-4">
                  {'★'.repeat(item.rating || 5)}
                </div>
                <blockquote className="text-sm sm:text-base font-serif italic text-[#171717] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex items-center gap-3 border-t border-[#171717]/8 pt-4">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.clientName}
                    className="w-10 h-10 rounded-full object-cover border border-[#171717]/10"
                  />
                )}
                <div>
                  <div className="text-xs font-semibold text-[#171717]">{item.clientName}</div>
                  <div className="text-[11px] text-[#6B675F]">
                    {item.project} • {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
