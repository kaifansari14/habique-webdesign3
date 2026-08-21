import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IProject } from '@habique/shared';
import { ArrowUpRight } from 'lucide-react';
import { fadeUpVariant } from '../../animations';
import { cn } from '../../utils/cn';

interface ProjectCardProps {
  project: IProject;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn('group flex flex-col', className)}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block relative w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-sm bg-stone-200"
      >
        {/* Project Image with Subtle Cinematic Zoom */}
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          loading="lazy"
        />

        {/* Ambient Dark Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-500" />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#171717]/80 backdrop-blur-md text-[#F4F1EB] text-[10px] uppercase tracking-widest rounded-sm border border-white/10">
          {project.category}
        </div>

        {/* Action Icon on Hover */}
        <div className="absolute bottom-4 right-4 z-10 w-10 h-10 rounded-full bg-white text-[#171717] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
          <ArrowUpRight className="w-5 h-5 text-[#171717]" />
        </div>
      </Link>

      {/* Metadata Bar */}
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-xl md:text-2xl text-[#171717] group-hover:text-[#A58B68] transition-colors leading-tight">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <span className="text-xs uppercase tracking-widest text-[#6B675F] font-mono shrink-0">
          {project.year}
        </span>
      </div>

      <div className="mt-1 flex items-center gap-3 text-xs text-[#6B675F]">
        <span>{project.location}</span>
        <span>•</span>
        <span>{project.area}</span>
      </div>
    </motion.div>
  );
};
