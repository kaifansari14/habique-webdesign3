import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { MobileMenu } from './MobileMenu';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface HeaderProps {
  isHeroDark?: boolean;
}

const navLinks = [
  { name: 'Work', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Process', path: '/process' },
  { name: 'AI Studio', path: '/ai-studio' },
  { name: 'Estimator', path: '/estimator' },
  { name: 'Contact', path: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ isHeroDark = false }) => {
  const { isScrolled } = useScrollPosition(50);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dynamic header styles based on scroll state
  const isSolid = isScrolled;
  const isTransparentOnHero = !isSolid;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
          isSolid
            ? 'bg-[#F4F1EB]/90 backdrop-blur-md shadow-sm py-4 border-b border-[#171717]/8 text-[#171717]'
            : isHeroDark
            ? 'bg-transparent py-6 text-white'
            : 'bg-transparent py-6 text-[#171717]'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex flex-col group focus:outline-none"
            aria-label="Habique Architecture Home"
          >
            <span
              className={cn(
                'font-serif text-2xl md:text-3xl tracking-[0.25em] font-normal transition-colors uppercase',
                isSolid ? 'text-[#171717]' : isHeroDark ? 'text-white' : 'text-[#171717]'
              )}
            >
              HABIQUE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    'text-xs uppercase tracking-widest font-medium transition-all duration-200 relative py-1 focus:outline-none focus-visible:text-[#A58B68]',
                    isActive
                      ? 'text-[#A58B68]'
                      : isSolid
                      ? 'text-[#171717]/80 hover:text-[#171717]'
                      : isHeroDark
                      ? 'text-white/80 hover:text-white'
                      : 'text-[#171717]/80 hover:text-[#171717]'
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#A58B68] animate-in fade-in" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <Button
                to="/contact"
                size="sm"
                variant={isSolid ? 'primary' : isHeroDark ? 'dark' : 'primary'}
              >
                Start a Project
              </Button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={cn(
                'lg:hidden p-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A58B68]',
                isSolid ? 'text-[#171717]' : isHeroDark ? 'text-white' : 'text-[#171717]'
              )}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
};
