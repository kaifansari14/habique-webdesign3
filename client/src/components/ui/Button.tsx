import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'dark' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  to?: string;
  href?: string;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  to,
  href,
  icon,
  className,
  disabled,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium transition-all duration-300 select-none uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B68] focus-visible:ring-offset-2';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-2 tracking-widest',
    md: 'text-xs md:text-sm px-6 py-3.5 gap-2.5 tracking-widest',
    lg: 'text-sm px-8 py-4 gap-3 tracking-widest',
  };

  const variantStyles = {
    primary:
      'bg-[#171717] text-[#F4F1EB] hover:bg-[#2A2927] active:scale-[0.98] border border-[#171717]',
    secondary:
      'bg-[#F4F1EB] text-[#171717] hover:bg-[#EBE7DF] active:scale-[0.98] border border-[#171717]/15',
    outline:
      'bg-transparent text-[#171717] border border-[#171717]/25 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F4F1EB]',
    dark:
      'bg-transparent text-[#F4F1EB] border border-white/20 hover:border-white hover:bg-white hover:text-[#171717]',
    accent:
      'bg-[#A58B68] text-white hover:bg-[#8E7554] active:scale-[0.98] border border-[#A58B68]',
    ghost:
      'bg-transparent text-[#171717] hover:bg-[#171717]/5 active:bg-[#171717]/10',
  };

  const combinedStyles = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  const content = (
    <>
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : icon ? (
        <span className="shrink-0">{icon}</span>
      ) : null}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedStyles}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={combinedStyles}>
        {content}
      </a>
    );
  }

  return (
    <button disabled={disabled || isLoading} className={combinedStyles} {...props}>
      {content}
    </button>
  );
};
