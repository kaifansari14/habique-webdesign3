import React from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'dark' | 'outline';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className,
}) => {
  const styles = {
    default: 'bg-[#EBE7DF] text-[#6B675F] border-[#171717]/10',
    accent: 'bg-[#A58B68]/15 text-[#8E7554] border-[#A58B68]/30',
    dark: 'bg-[#171717] text-[#F4F1EB] border-white/10',
    outline: 'bg-transparent text-[#171717] border-[#171717]/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-[11px] font-medium uppercase tracking-widest rounded-sm border select-none',
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
