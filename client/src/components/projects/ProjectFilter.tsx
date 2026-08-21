import React from 'react';
import { ProjectCategory } from '@habique/shared';
import { cn } from '../../utils/cn';

interface ProjectFilterProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  categories?: string[];
}

const DEFAULT_CATEGORIES = [
  'All',
  'Residential',
  'Villas',
  'Apartments',
  'Interiors',
  'Commercial',
  'Renovation',
];

export const ProjectFilter: React.FC<ProjectFilterProps> = ({
  activeCategory,
  onSelectCategory,
  categories = DEFAULT_CATEGORIES,
}) => {
  return (
    <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 pt-1 no-scrollbar select-none">
      {categories.map((cat) => {
        const isSelected = activeCategory === cat;
        return (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={cn(
              'px-5 py-2 text-xs uppercase tracking-widest font-medium rounded-sm transition-all duration-200 shrink-0 cursor-pointer border',
              isSelected
                ? 'bg-[#171717] text-[#F4F1EB] border-[#171717] shadow-sm'
                : 'bg-transparent text-[#6B675F] border-[#171717]/10 hover:border-[#171717]/30 hover:text-[#171717]'
            )}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};
