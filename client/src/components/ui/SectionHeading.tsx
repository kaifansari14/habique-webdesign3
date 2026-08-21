import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { fadeUpVariant } from '../../animations';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className,
}) => {
  const isDark = theme === 'dark';

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={cn(
        'max-w-3xl mb-12 md:mb-16',
        align === 'center' ? 'mx-auto text-center' : align === 'right' ? 'ml-auto text-right' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-3 mb-4 justify-start">
          <span className="w-8 h-[1px] bg-[#A58B68]" />
          <span
            className={cn(
              'text-xs font-semibold uppercase tracking-widest text-[#A58B68]',
              isDark ? 'text-[#A58B68]' : 'text-[#8E7554]'
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          'text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.1] tracking-tight font-serif uppercase',
          isDark ? 'text-[#F4F1EB]' : 'text-[#171717]'
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'mt-5 text-base md:text-lg leading-relaxed font-light',
            isDark ? 'text-stone-300' : 'text-[#6B675F]'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
