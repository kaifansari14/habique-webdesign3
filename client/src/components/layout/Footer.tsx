import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { InstagramIcon, LinkedInIcon, FacebookIcon } from '../ui/SocialIcons';

export const Footer: React.FC = () => {
  const { settings } = useSettings();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171717] text-[#F4F1EB] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block font-serif text-3xl md:text-4xl tracking-[0.25em] text-[#F4F1EB] uppercase">
              {settings.brandName || 'HABIQUE'}
            </Link>
            <p className="text-sm text-stone-400 font-light max-w-md leading-relaxed">
              {settings.tagline || 'Unique Habitats. Thoughtfully Designed.'}
            </p>
            <p className="text-xs text-stone-400 max-w-md leading-relaxed">
              An architectural and bespoke interior design studio crafting timeless spaces rooted in light, material honesty, and human experience.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-stone-400 hover:text-white hover:border-[#A58B68] transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              {settings.linkedin && (
                <a
                  href={settings.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-stone-400 hover:text-white hover:border-[#A58B68] transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              )}
              {settings.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-stone-400 hover:text-white hover:border-[#A58B68] transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#A58B68] mb-6">
              Studio
            </h4>
            <ul className="space-y-3 text-sm font-light text-stone-400">
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Portfolio & Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services & Disciplines
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About the Studio
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-white transition-colors">
                  Client Stories
                </Link>
              </li>
            </ul>
          </div>

          {/* Interactive Tools */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#A58B68] mb-6">
              Experience
            </h4>
            <ul className="space-y-3 text-sm font-light text-stone-400">
              <li>
                <Link to="/estimator" className="hover:text-white transition-colors flex items-center gap-1">
                  Cost Estimator <ArrowUpRight className="w-3.5 h-3.5 text-[#A58B68]" />
                </Link>
              </li>
              <li>
                <Link to="/ai-studio" className="hover:text-white transition-colors flex items-center gap-1">
                  AI Design Studio <ArrowUpRight className="w-3.5 h-3.5 text-[#A58B68]" />
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Request Consultation
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white text-xs text-stone-500 pt-4 block">
                  Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Contact Info */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#A58B68] mb-6">
              Contact
            </h4>
            <div className="space-y-4 text-xs font-light text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A58B68] shrink-0 mt-0.5" />
                <span>
                  {settings.address || '742 Evergreen Terrace, Suite 400'}
                  <br />
                  {settings.city || 'San Francisco, CA'}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A58B68] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A58B68] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {currentYear} Habique Architecture & Interior Design. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Unique Habitats. Thoughtfully Designed.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
