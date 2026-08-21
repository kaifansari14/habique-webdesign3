import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projectsApi } from '../../api/projects.api';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { ProjectFilter } from '../../components/projects/ProjectFilter';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { IProject } from '@habique/shared';
import { Search, Loader2 } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ProjectsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  const [projects, setProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    updatePageSEO({
      title: 'Portfolio & Architectural Commissions',
      description: 'Explore Habique’s portfolio of private residences, alpine villas, urban lofts, and bespoke interiors.',
    });

    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const res = await projectsApi.getAll({
          category: activeCategory !== 'All' ? activeCategory : undefined,
          search: searchQuery.trim() || undefined,
        });
        if (res.data) {
          setProjects(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch projects:', err);
      } finally {
        setIsLoading(false);
      }
    };

    const timeout = setTimeout(fetchProjects, 200);
    return () => clearTimeout(timeout);
  }, [activeCategory, searchQuery]);

  const handleCategorySelect = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <SectionHeading
        eyebrow="Architectural Portfolio"
        title="Curated Habitats & Commissions"
        subtitle="A collection of private residences, mountain pavilions, and urban sanctuaries tailored around natural light and tactile materiality."
      />

      {/* Filter and Search Bar Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-12 border-b border-[#171717]/10 pb-6">
        <ProjectFilter
          activeCategory={activeCategory}
          onSelectCategory={handleCategorySelect}
        />

        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-[#6B675F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or locations..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#EBE7DF]/70 border border-[#171717]/15 rounded-sm text-xs focus:outline-none focus:border-[#171717]"
          />
        </div>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading architectural portfolio...</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="py-20 text-center bg-[#EBE7DF]/50 rounded-sm p-12 border border-[#171717]/8">
          <h3 className="font-serif text-2xl text-[#171717]">No projects found in this category</h3>
          <p className="text-xs text-[#6B675F] mt-2 max-w-md mx-auto">
            Try adjusting your search criteria or selecting a different category filter.
          </p>
          <button
            onClick={() => {
              handleCategorySelect('All');
              setSearchQuery('');
            }}
            className="mt-6 px-4 py-2 bg-[#171717] text-[#F4F1EB] text-xs uppercase tracking-wider font-semibold rounded-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};
