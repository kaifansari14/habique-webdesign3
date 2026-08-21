import React from 'react';
import { Link } from 'react-router-dom';
import { IProject } from '@habique/shared';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

interface HorizontalProjectScrollerProps {
  projects: IProject[];
}

export const HorizontalProjectScroller: React.FC<HorizontalProjectScrollerProps> = ({ projects }) => {
  const displayProjects = projects.slice(0, 6);

  return (
    <section className="py-24 bg-[#171717] text-[#F4F1EB] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Selected Commissions"
          title="Featured Habitats"
          subtitle="A curated selection of residential monoliths, serene urban courtyards, and luxury penthouses."
          theme="dark"
          className="mb-0"
        />

        <div className="shrink-0">
          <Button to="/projects" variant="dark" icon={<ArrowUpRight className="w-4 h-4" />}>
            View All Work
          </Button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="w-full overflow-x-auto pb-8 pt-2 px-6 sm:px-8 no-scrollbar">
        <div className="flex gap-8 w-max">
          {displayProjects.map((project, index) => (
            <div
              key={project._id || project.slug}
              className="w-[85vw] sm:w-[460px] lg:w-[540px] shrink-0 group flex flex-col"
            >
              <Link
                to={`/projects/${project.slug}`}
                className="block relative w-full aspect-[16/11] overflow-hidden rounded-sm bg-stone-900 border border-white/10"
              >
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#A58B68] font-semibold">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#F4F1EB] mt-1 group-hover:text-[#A58B68] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-stone-400 mt-1">
                      {project.location} • {project.year}
                    </p>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 flex items-center justify-center group-hover:bg-[#A58B68] group-hover:border-[#A58B68] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
