import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IService } from '@habique/shared';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { fadeUpVariant } from '../../animations';

interface ServiceCardProps {
  service: IService;
  index: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="group bg-[#EBE7DF]/60 hover:bg-[#EBE7DF] p-8 md:p-10 rounded-sm border border-[#171717]/8 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
            0{index + 1}
          </span>
          <span className="w-8 h-[1px] bg-[#171717]/15 group-hover:w-16 group-hover:bg-[#A58B68] transition-all duration-300" />
        </div>

        <h3 className="font-serif text-2xl md:text-3xl text-[#171717] mb-3 leading-snug">
          <Link to={`/services/${service.slug}`} className="hover:text-[#A58B68] transition-colors">
            {service.title}
          </Link>
        </h3>

        <p className="text-sm text-[#6B675F] leading-relaxed mb-6">
          {service.shortDescription}
        </p>

        {/* Deliverables snippet */}
        {service.deliverables && service.deliverables.length > 0 && (
          <ul className="space-y-2 mb-8 border-t border-[#171717]/8 pt-6">
            {service.deliverables.slice(0, 3).map((item, i) => (
              <li key={i} className="text-xs text-[#171717]/80 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A58B68] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        to={`/services/${service.slug}`}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#171717] group-hover:text-[#A58B68] transition-colors pt-4"
      >
        <span>Explore Discipline</span>
        <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};
