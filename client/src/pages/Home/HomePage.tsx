import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { HorizontalProjectScroller } from '../../components/projects/HorizontalProjectScroller';
import { ProcessTimeline } from '../../components/services/ProcessTimeline';
import { useSettings } from '../../context/SettingsContext';
import { projectsApi } from '../../api/projects.api';
import { testimonialsApi } from '../../api/testimonials.api';
import { IProject, ITestimonial } from '@habique/shared';
import { updatePageSEO } from '../../utils/seo';

export const HomePage: React.FC = () => {
  const { settings } = useSettings();
  const [featuredProjects, setFeaturedProjects] = useState<IProject[]>([]);
  const [testimonials, setTestimonials] = useState<ITestimonial[]>([]);
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);

  useEffect(() => {
    updatePageSEO({
      title: 'Habique | Architecture & Bespoke Interior Design Studio',
      description:
        'Habique crafts timeless residences, luxury villas, and bespoke interiors with unified architectural rigor and turnkey execution.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ArchitectureFirm',
        name: settings.brandName || 'Habique',
        description: settings.tagline,
        url: window.location.origin,
      },
    });

    const loadData = async () => {
      try {
        const [projRes, testRes] = await Promise.all([
          projectsApi.getAll({ limit: 6, featured: true }),
          testimonialsApi.getAll(),
        ]);
        if (projRes.data) setFeaturedProjects(projRes.data);
        if (testRes) setTestimonials(testRes);
      } catch (err) {
        console.error('Failed to load homepage data:', err);
      }
    };

    loadData();
  }, [settings]);

  const pillars = settings.editorialIntro?.pillars || [
    {
      number: '01',
      title: 'Architecture',
      description: 'Site-responsive structural design, fluid spatial zoning, and timeless monolithic silhouettes.',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
    },
    {
      number: '02',
      title: 'Interior Design',
      description: 'Bespoke joinery, tailored palettes, curated lighting, and tactile material compositions.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    },
    {
      number: '03',
      title: 'Execution',
      description: 'Turnkey fabrication, millimeter precision engineering, and disciplined on-site craftsmanship.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      number: '04',
      title: 'Project Management',
      description: 'Transparent milestone scheduling, stringent quality benchmarks, and stress-free handover.',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center bg-[#171717] text-[#F4F1EB] overflow-hidden px-6 pt-28 pb-16">
        {/* Background Architectural Imagery with Cinematic Gradient */}
        <div className="absolute inset-0 z-0">
          <img
            src={
              settings.heroContent?.heroImage ||
              'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop'
            }
            alt="Habique Architectural Architecture"
            className="w-full h-full object-cover opacity-45 scale-105 transform motion-safe:animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/40 to-black/60" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] uppercase tracking-[0.25em] text-[#A58B68] mb-6 font-medium"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{settings.heroContent?.badge || 'ARCHITECTURE & BESPOKE INTERIORS'}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-light leading-[1.05] tracking-tight uppercase max-w-4xl text-[#F4F1EB]"
          >
            {settings.heroContent?.headline || (
              <>
                YOUR SPACE. <br />
                YOUR STORY.
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-stone-300 font-light max-w-2xl leading-relaxed"
          >
            {settings.heroContent?.subheading ||
              'Architecture, interiors and turnkey execution crafted around the way you live, work and experience space.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Button
              to="/contact"
              size="lg"
              variant="accent"
              className="w-full sm:w-auto"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {settings.heroContent?.primaryCtaText || 'Start Your Project'}
            </Button>
            <Button
              to="/projects"
              size="lg"
              variant="dark"
              className="w-full sm:w-auto"
            >
              {settings.heroContent?.secondaryCtaText || 'Explore Projects'}
            </Button>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-stone-400">
          <span className="text-[10px] uppercase tracking-[0.3em] font-mono">Scroll</span>
          <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden">
            <div className="w-full h-1/2 bg-[#A58B68] animate-bounce" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. EDITORIAL INTRODUCTION & FOUR PILLARS */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#A58B68]" />
              <span className="text-xs uppercase tracking-widest text-[#8E7554] font-semibold">
                Studio Philosophy
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif uppercase leading-[1.1] text-[#171717]">
              {settings.editorialIntro?.headline || 'WE CREATE HABITATS, NOT JUST INTERIORS.'}
            </h2>

            <p className="text-base text-[#171717] font-medium leading-relaxed">
              {settings.editorialIntro?.subheadline ||
                'At Habique, every residence and commercial space is conceived as a tactile conversation between light, material, volume, and the human condition.'}
            </p>

            <p className="text-sm text-[#6B675F] leading-relaxed">
              {settings.editorialIntro?.description ||
                'We unify architectural rigour with bespoke artisanal craftsmanship. From initial concept sketch to final turnkey handover, our multidisciplinary team coordinates every nuance of structure, cabinetry, lighting, and materiality with unwavering attention to detail.'}
            </p>

            <div className="pt-4">
              <Button to="/about" variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
                Read Our Story
              </Button>
            </div>
          </div>

          {/* Right Column: 4 Interactive Pillars */}
          <div className="lg:col-span-7 space-y-4">
            {pillars.map((pillar, idx) => {
              const isActive = activePillarIndex === idx;
              return (
                <div
                  key={pillar.number}
                  onMouseEnter={() => setActivePillarIndex(idx)}
                  className={`p-6 sm:p-8 rounded-sm border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#171717] text-[#F4F1EB] border-[#171717] shadow-xl'
                      : 'bg-[#EBE7DF]/50 text-[#171717] border-[#171717]/8 hover:bg-[#EBE7DF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs uppercase tracking-widest ${
                            isActive ? 'text-[#A58B68]' : 'text-[#8E7554]'
                          }`}
                        >
                          {pillar.number}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl leading-snug">
                          {pillar.title}
                        </h3>
                      </div>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed max-w-xl ${
                          isActive ? 'text-stone-300' : 'text-[#6B675F]'
                        }`}
                      >
                        {pillar.description}
                      </p>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                        isActive
                          ? 'bg-[#A58B68] text-white rotate-45'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURED PROJECTS HORIZONTAL SCROLLER */}
      {/* ========================================================================= */}
      <HorizontalProjectScroller projects={featuredProjects} />

      {/* ========================================================================= */}
      {/* 4. AI DESIGN STUDIO TEASER BANNER */}
      {/* ========================================================================= */}
      <section className="py-24 px-6 sm:px-8 bg-[#EBE7DF]">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#171717] text-[#F4F1EB] rounded-sm p-8 sm:p-14 lg:p-16 relative overflow-hidden border border-white/10">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden lg:block opacity-30 pointer-events-none">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"
                alt="AI Visualization Preview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#A58B68]/20 text-[#A58B68] text-xs uppercase tracking-widest font-semibold rounded-sm">
                <Sparkles className="w-3.5 h-3.5" /> Proprietary Design Intelligence
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif uppercase text-[#F4F1EB] leading-tight">
                Visualise Your Space in Seconds
              </h2>

              <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
                Upload a photograph of your existing space and select your preferred architectural aesthetic (Japandi, Minimalist, Luxury, or Modern). Our AI Studio visualizes atmospheric concepts to ignite your design consultation.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <Button to="/ai-studio" variant="accent" size="lg" icon={<Sparkles className="w-4 h-4" />}>
                  Launch AI Studio
                </Button>
                <Button to="/estimator" variant="dark" size="lg">
                  Calculate Project Cost
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. TACTILE MATERIAL PALETTES */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Material Honesty"
          title="Curated Textures & Finishes"
          subtitle="We believe materials should age with grace. We specify authentic, high-performance stones, timber, and metals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Silver Travertine',
              category: 'Natural Stone',
              image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=600&auto=format&fit=crop',
              desc: 'Cross-cut unpolished travertine bringing quiet mineral presence.',
            },
            {
              title: 'Smoked Alpine Oak',
              category: 'Timber',
              image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop',
              desc: 'Hand-scraped matte finished timber with acoustic dampening.',
            },
            {
              title: 'Calacatta Viola',
              category: 'Marble',
              image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600&auto=format&fit=crop',
              desc: 'Dramatic deep purple veined Italian breccia marble.',
            },
            {
              title: 'Unlacquered Brass',
              category: 'Metal',
              image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=600&auto=format&fit=crop',
              desc: 'Hand-linished living metal developing a rich organic patina.',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group bg-[#EBE7DF]/50 p-4 rounded-sm border border-[#171717]/8 flex flex-col"
            >
              <div className="aspect-square overflow-hidden rounded-xs bg-stone-200 mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#A58B68] font-mono font-semibold">
                {item.category}
              </span>
              <h4 className="font-serif text-xl text-[#171717] mt-1">{item.title}</h4>
              <p className="text-xs text-[#6B675F] mt-1 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. TURNKEY PROCESS TIMELINE */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-8 bg-[#EBE7DF]/40 border-y border-[#171717]/8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Turnkey Execution"
            title="The 8-Stage Turnkey Method"
            subtitle="From lifestyle discovery and laser site measurement to bespoke fabrication and white-glove handover."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CLIENT STORIES / TESTIMONIALS */}
      {/* ========================================================================= */}
      {testimonials.length > 0 && (
        <section className="py-24 sm:py-32 px-6 sm:px-8 max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Client Experiences"
            title="Stories of Transformed Spaces"
            subtitle="Genuine experiences shared by homeowners and patrons who entrusted their spaces to Habique."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((item) => (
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
        </section>
      )}

      {/* ========================================================================= */}
      {/* 8. FINAL CALL TO ACTION */}
      {/* ========================================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-8 bg-[#171717] text-[#F4F1EB] text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <span className="text-xs uppercase tracking-[0.25em] text-[#A58B68] font-semibold">
            Begin the Journey
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light uppercase tracking-tight">
            Ready to shape your architectural habitat?
          </h2>
          <p className="text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Schedule a private creative consultation with our design directors. We welcome select residential and commercial commissions worldwide.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to="/contact" variant="accent" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
              Request Design Consultation
            </Button>
            <Button to="/estimator" variant="dark" size="lg">
              Explore Cost Estimator
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
