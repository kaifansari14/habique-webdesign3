import React, { useEffect } from 'react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ProcessTimeline } from '../../components/services/ProcessTimeline';
import { Button } from '../../components/ui/Button';
import { ArrowRight, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ProcessPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO({
      title: 'Our Turnkey Architectural Process',
      description: 'Explore Habique’s disciplined 8-stage turnkey execution methodology from site measurement to white-glove handover.',
    });
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Methodology"
        title="The Turnkey Architecture Lifecycle"
        subtitle="A structured, predictable, and transparent 8-stage execution roadmap engineered to deliver museum-grade precision without budget overruns."
      />

      <div className="mb-20">
        <ProcessTimeline />
      </div>

      {/* Guarantee & Transparency Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-[#EBE7DF]/70 p-8 rounded-sm border border-[#171717]/8 space-y-3">
          <Clock className="w-6 h-6 text-[#A58B68]" />
          <h4 className="font-serif text-2xl text-[#171717]">Fixed Milestone Scheduling</h4>
          <p className="text-xs text-[#6B675F] leading-relaxed">
            We provide a locked Gantt chart with weekly progress deliverables, video site inspections, and clear handover benchmarks.
          </p>
        </div>

        <div className="bg-[#EBE7DF]/70 p-8 rounded-sm border border-[#171717]/8 space-y-3">
          <ShieldCheck className="w-6 h-6 text-[#A58B68]" />
          <h4 className="font-serif text-2xl text-[#171717]">Turnkey Quality Audits</h4>
          <p className="text-xs text-[#6B675F] leading-relaxed">
            Over 120 individual inspection checkpoints across waterproofing, MEP concealed conduits, joinery alignment, and acoustic performance.
          </p>
        </div>

        <div className="bg-[#EBE7DF]/70 p-8 rounded-sm border border-[#171717]/8 space-y-3">
          <CheckCircle2 className="w-6 h-6 text-[#A58B68]" />
          <h4 className="font-serif text-2xl text-[#171717]">Transparent BOQ Accounting</h4>
          <p className="text-xs text-[#6B675F] leading-relaxed">
            Zero hidden costs or sudden mid-construction price spikes. All itemized material specifications are verified prior to site mobilization.
          </p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-[#171717] text-[#F4F1EB] p-8 sm:p-14 rounded-sm text-center max-w-4xl mx-auto space-y-6 border border-white/10">
        <h3 className="font-serif text-3xl sm:text-4xl text-[#F4F1EB]">
          Experience Turnkey Peace of Mind
        </h3>
        <p className="text-xs sm:text-sm text-stone-300 font-light max-w-lg mx-auto leading-relaxed">
          Let our multidisciplinary architects and master craftsmen take full ownership of your space from concept blueprint to finished keys.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/contact" variant="accent" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
            Start Your Commission
          </Button>
          <Button to="/estimator" variant="dark" size="lg">
            Calculate Project Estimate
          </Button>
        </div>
      </div>
    </div>
  );
};
