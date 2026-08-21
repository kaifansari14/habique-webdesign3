import React, { useState, useEffect } from 'react';
import { servicesApi } from '../../api/services.api';
import { ServiceCard } from '../../components/services/ServiceCard';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Button } from '../../components/ui/Button';
import { IService } from '@habique/shared';
import { Loader2, ArrowRight } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<IService[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    updatePageSEO({
      title: 'Architectural & Interior Design Disciplines',
      description: 'Explore Habique’s multidisciplinary practices: residential architecture, turnkey execution, interior detailing, and historic renovation.',
    });

    const fetchServices = async () => {
      try {
        const data = await servicesApi.getAll();
        setServices(data);
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Disciplines & Capabilities"
        title="Comprehensive Architectural Practices"
        subtitle="From initial master-planning schematics to custom cabinetry and white-glove turnkey execution, we provide singular accountability."
      />

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading studio disciplines...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <ServiceCard key={service._id || service.slug} service={service} index={index} />
          ))}
        </div>
      )}

      {/* Consultation Banner */}
      <div className="bg-[#171717] text-[#F4F1EB] p-8 sm:p-14 rounded-sm flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
        <div className="space-y-2 max-w-xl">
          <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
            Custom Commissions
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EB]">
            Need a tailored architectural scope?
          </h3>
          <p className="text-xs sm:text-sm text-stone-400 font-light">
            We adapt our multidisciplinary workflow to suit private residential estates, penthouse overhauls, and commercial flagship ateliers.
          </p>
        </div>

        <div className="shrink-0">
          <Button to="/contact" variant="accent" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
            Request Studio Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};
