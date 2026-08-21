import React, { useEffect } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Button } from '../../components/ui/Button';
import { ArrowRight, Compass, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO({
      title: 'About the Studio & Architectural Philosophy',
      description: 'Learn about Habique’s multidisciplinary ethos, design principles, and dedication to crafting timeless human habitats.',
    });
  }, []);

  return (
    <div className="pt-32 pb-24">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <SectionHeading
          eyebrow="Studio Philosophy"
          title="Unique Habitats. Thoughtfully Designed."
          subtitle="Habique was founded on a singular architectural conviction: that physical space profoundly shapes human emotion, ritual, and tranquility."
        />
      </div>

      {/* Large Visual Section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="aspect-[16/8] rounded-sm overflow-hidden bg-stone-900 border border-[#171717]/10 shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop"
            alt="Habique Studio Work"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Philosophy Columns */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 mb-24">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
            01. Structural Honesty
          </span>
          <h3 className="font-serif text-3xl text-[#171717]">
            Architecture Born From Its Environment
          </h3>
          <p className="text-sm text-[#6B675F] leading-relaxed">
            We avoid superficial decoration in favor of authentic tectonic weight. Every wall angle, cantilevered slab, and ceiling plane is calculated to capture changing natural sunlight angles while harmonizing with the surrounding site topography.
          </p>
        </div>

        <div className="space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
            02. Tactile Materiality
          </span>
          <h3 className="font-serif text-3xl text-[#171717]">
            Materials That Age With Grace
          </h3>
          <p className="text-sm text-[#6B675F] leading-relaxed">
            We work with authentic natural stones, hand-scraped alpine oak, lime plaster, and living unlacquered metals that develop rich bespoke patinas. In a world of disposable synthetic veneers, our spaces cultivate permanent character.
          </p>
        </div>
      </div>

      {/* Core Studio Beliefs */}
      <div className="bg-[#171717] text-[#F4F1EB] py-24 px-6 sm:px-8 mb-24">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Core Tenets"
            title="What We Believe"
            subtitle="The non-negotiable principles guiding every line drawn and joint crafted by Habique."
            theme="dark"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#21201E] rounded-sm border border-white/10 space-y-3">
              <Compass className="w-6 h-6 text-[#A58B68]" />
              <h4 className="font-serif text-2xl text-[#F4F1EB]">Singular Accountability</h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                We believe dividing design and execution leads to compromises. By unifying architecture, procurement, and fit-out, we protect the purity of the design intent.
              </p>
            </div>

            <div className="p-8 bg-[#21201E] rounded-sm border border-white/10 space-y-3">
              <ShieldCheck className="w-6 h-6 text-[#A58B68]" />
              <h4 className="font-serif text-2xl text-[#F4F1EB]">Millimeter Discipline</h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                True luxury exists in the invisible tolerances: zero-reveal shadow gaps, flush baseboards, aligned tile veins, and silent acoustic transitions.
              </p>
            </div>

            <div className="p-8 bg-[#21201E] rounded-sm border border-white/10 space-y-3">
              <Sparkles className="w-6 h-6 text-[#A58B68]" />
              <h4 className="font-serif text-2xl text-[#F4F1EB]">Human Well-being</h4>
              <p className="text-xs text-stone-400 leading-relaxed">
                Beyond visual grandeur, a home must provide psychological sanctuary. We prioritize acoustic dampening, natural cross-ventilation, and warm circadian illumination.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6">
        <h3 className="font-serif text-3xl sm:text-4xl text-[#171717] uppercase">
          Collaborate With Our Design Team
        </h3>
        <p className="text-sm text-[#6B675F] max-w-lg mx-auto leading-relaxed">
          Whether you are acquiring bare land for a ground-up villa or reconfiguring a heritage penthouse, we invite you to start a dialogue.
        </p>
        <div className="pt-2">
          <Button to="/contact" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
            Request Studio Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};
