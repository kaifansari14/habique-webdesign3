import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { InstagramIcon } from '../ui/SocialIcons';
import { useSettings } from '../../context/SettingsContext';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { name: 'Work', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Process', path: '/process' },
  { name: 'Cost Estimator', path: '/estimator' },
  { name: 'AI Studio', path: '/ai-studio' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Contact', path: '/contact' },
];

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { settings } = useSettings();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-[#171717] text-[#F4F1EB] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <Link to="/" onClick={onClose} className="font-serif text-2xl tracking-[0.25em] text-[#F4F1EB]">
              HABIQUE
            </Link>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/20 text-stone-300 hover:text-white hover:border-white transition-colors"
              aria-label="Close Navigation Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="my-auto py-8">
            <ul className="flex flex-col gap-4 sm:gap-6">
              {navLinks.map((link, idx) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}
                  >
                    <Link
                      to={link.path}
                      onClick={onClose}
                      className={`group flex items-center justify-between text-2xl sm:text-3xl font-serif tracking-tight transition-colors ${
                        isActive ? 'text-[#A58B68]' : 'text-stone-300 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity text-[#A58B68]" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Info & Contact */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-400">
            <div className="flex flex-col gap-1">
              <a href={`tel:${settings.phone}`} className="hover:text-white flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#A58B68]" /> {settings.phone}
              </a>
              <a href={`mailto:${settings.email}`} className="hover:text-white flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#A58B68]" /> {settings.email}
              </a>
            </div>

            <div className="flex items-center gap-4">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-white/10 rounded-full hover:border-[#A58B68] text-stone-300 hover:text-[#A58B68] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              <Link
                to="/contact"
                onClick={onClose}
                className="px-4 py-2 bg-[#A58B68] text-white uppercase tracking-wider font-semibold text-xs rounded-sm hover:bg-[#8E7554]"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
