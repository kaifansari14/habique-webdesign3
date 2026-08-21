import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant } from '../../animations';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables?: string[];
  duration?: string;
}

const DEFAULT_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Lifestyle Audit',
    description:
      'We conduct an in-depth creative discovery dialogue to unpack your spatial routines, aesthetic sensibilities, and functional aspirations.',
    deliverables: ['Creative Brief Document', 'Feasibility Assessment', 'Budget Modeling'],
    duration: 'Week 1',
  },
  {
    number: '02',
    title: 'Site Measurement & BIM Survey',
    description:
      'Precision laser scanning of the property to establish millimeter-accurate architectural drawings, structural points, and daylight angles.',
    deliverables: ['As-Built Architectural Plans', 'Sun Path Analysis'],
    duration: 'Week 2',
  },
  {
    number: '03',
    title: 'Concept & Spatial Zoning',
    description:
      'Developing initial volumetric sketches, circulation flows, mood boards, and primary spatial zoning.',
    deliverables: ['Schematic Layouts', 'Material Mood Boards'],
    duration: 'Weeks 3–4',
  },
  {
    number: '04',
    title: '3D Photorealistic Visualization',
    description:
      'Transforming concept plans into high-fidelity 3D atmospheric renderings with exact lighting, joinery, and textures.',
    deliverables: ['Photorealistic 3D Renders', 'Virtual Walkthrough'],
    duration: 'Weeks 5–6',
  },
  {
    number: '05',
    title: 'Material Curation & Sourcing',
    description:
      'Selecting tactile slabs, sustainably harvested hardwoods, architectural hardware, and custom fabric swatches in our studio.',
    deliverables: ['Physical Material Tray', 'Detailed BOQ Specifications'],
    duration: 'Week 7',
  },
  {
    number: '06',
    title: 'Turnkey Execution & Fit-Out',
    description:
      'Our dedicated structural engineers and master craftsmen execute on site with rigorous weekly progress reporting and zero compromises.',
    deliverables: ['On-Site Engineering', 'Bespoke Joinery Fabrication'],
    duration: 'Months 2–5',
  },
  {
    number: '07',
    title: 'Multi-Point Quality Audits',
    description:
      'Conducting strict acoustic, electrical, plumbing, and finish inspections against Habique’s luxury performance standards.',
    deliverables: ['Quality Audit Report', 'Defect-Free Certification'],
    duration: 'Handover Week -1',
  },
  {
    number: '08',
    title: 'White-Glove Handover',
    description:
      'Deep detailing, final styling, and welcoming you into your finished architectural habitat with comprehensive care documentation.',
    deliverables: ['Keys & Handover Dossier', '10-Year Craftsmanship Warranty'],
    duration: 'Final Handover',
  },
];

export const ProcessTimeline: React.FC<{ steps?: ProcessStep[] }> = ({ steps = DEFAULT_STEPS }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((step, idx) => (
        <motion.div
          key={step.number}
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="relative bg-[#EBE7DF]/50 p-6 md:p-8 rounded-sm border border-[#171717]/8 flex flex-col justify-between hover:border-[#A58B68]/40 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="font-serif text-3xl font-light text-[#A58B68]">
                {step.number}
              </span>
              {step.duration && (
                <span className="text-[10px] uppercase tracking-widest text-[#6B675F] bg-[#F4F1EB] px-2 py-0.5 rounded-xs border border-[#171717]/5">
                  {step.duration}
                </span>
              )}
            </div>

            <h3 className="font-serif text-xl text-[#171717] mb-3 leading-snug">
              {step.title}
            </h3>

            <p className="text-xs text-[#6B675F] leading-relaxed mb-4">
              {step.description}
            </p>
          </div>

          {step.deliverables && (
            <div className="border-t border-[#171717]/8 pt-4 mt-2">
              <span className="text-[10px] uppercase tracking-widest text-[#171717] font-semibold block mb-2">
                Deliverables:
              </span>
              <ul className="space-y-1">
                {step.deliverables.map((d, i) => (
                  <li key={i} className="text-[11px] text-[#6B675F]">
                    • {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
