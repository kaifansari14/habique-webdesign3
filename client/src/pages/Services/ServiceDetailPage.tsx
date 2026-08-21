import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { servicesApi } from '../../api/services.api';
import { IService, IProject } from '@habique/shared';
import { Button } from '../../components/ui/Button';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<IService | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchService = async () => {
      setIsLoading(true);
      try {
        const data = await servicesApi.getBySlug(slug);
        setService(data.service);
        setRelatedProjects(data.relatedProjects || []);

        updatePageSEO({
          title: `${data.service.title} | Discipline`,
          description: data.service.shortDescription,
          image: data.service.heroImage,
        });
      } catch (err) {
        console.error('Failed to load service:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchService();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-stone-500 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
        <span className="text-xs uppercase tracking-widest font-mono">Loading discipline details...</span>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8">
        <h2 className="text-3xl font-serif text-[#171717] mb-4">Discipline Not Found</h2>
        <Button to="/services" variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
          View All Disciplines
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#6B675F] hover:text-[#171717] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Disciplines</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-16">
        <div className="relative w-full aspect-[16/8] rounded-sm overflow-hidden bg-stone-900 shadow-2xl border border-[#171717]/10">
          <img
            src={service.heroImage}
            alt={service.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

          <div className="absolute bottom-8 left-8 right-8 max-w-3xl">
            <span className="text-[11px] uppercase tracking-widest text-[#A58B68] font-semibold">
              Discipline Practice
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#F4F1EB] mt-2 uppercase font-light">
              {service.title}
            </h1>
            <p className="text-sm sm:text-base text-stone-300 font-light mt-3 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content & Deliverables */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68]">
            Discipline Overview
          </h2>
          <p className="text-base sm:text-lg text-[#171717] font-light leading-relaxed whitespace-pre-line">
            {service.description}
          </p>

          {/* Process Timeline for this Service */}
          {service.process && service.process.length > 0 && (
            <div className="pt-8 space-y-6">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#171717]">
                Milestone Workflow
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.process.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-[#EBE7DF]/60 rounded-sm border border-[#171717]/8 space-y-2"
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
                      Step {step.step}
                    </span>
                    <h4 className="font-serif text-xl text-[#171717]">{step.title}</h4>
                    <p className="text-xs text-[#6B675F] leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Deliverables Checklist (4 cols) */}
        <div className="lg:col-span-4 bg-[#EBE7DF]/70 p-6 sm:p-8 rounded-sm border border-[#171717]/10 h-fit space-y-6">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-3 border-b border-[#171717]/10">
            Discipline Deliverables
          </h3>

          <ul className="space-y-3">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="text-xs text-[#171717] flex items-start gap-2.5 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#A58B68] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#171717]/10">
            <Button to="/contact" variant="primary" size="sm" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
              Commission This Discipline
            </Button>
          </div>
        </div>
      </div>

      {/* Relevant Portfolio Projects */}
      {relatedProjects.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 border-t border-[#171717]/10 pt-16">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Exemplary Output
            </span>
            <h3 className="font-serif text-3xl text-[#171717] mt-1">
              Projects Utilizing this Discipline
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProjects.map((p) => (
              <ProjectCard key={p._id || p.slug} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
