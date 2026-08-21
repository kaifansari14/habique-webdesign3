import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Layers,
  Sparkles,
  CalendarCheck,
  MessageSquareQuote,
  HelpCircle,
  Settings,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navigationItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
  { name: 'Leads & Enquiries', path: '/admin/leads', icon: Users },
  { name: 'Consultations', path: '/admin/consultations', icon: CalendarCheck },
  { name: 'Projects CMS', path: '/admin/projects', icon: FolderKanban },
  { name: 'Services CMS', path: '/admin/services', icon: Layers },
  { name: 'AI Studio Logs', path: '/admin/ai-generations', icon: Sparkles },
  { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquareQuote },
  { name: 'FAQs CMS', path: '/admin/faqs', icon: HelpCircle },
  { name: 'Website Settings', path: '/admin/settings', icon: Settings },
];

export const AdminSidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-[#171717] text-[#F4F1EB] flex flex-col justify-between shrink-0 min-h-screen border-r border-white/10 select-none">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link to="/admin" className="font-serif text-xl tracking-[0.2em] text-[#F4F1EB] uppercase">
            HABIQUE <span className="text-[10px] tracking-widest text-[#A58B68] block font-sans">Control Hub</span>
          </Link>
        </div>

        {/* User Badge */}
        {user && (
          <div className="px-6 py-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#A58B68] text-white flex items-center justify-center font-semibold text-xs uppercase">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-semibold text-[#F4F1EB] truncate">{user.name}</div>
              <div className="text-[10px] uppercase tracking-wider text-[#A58B68] font-mono">{user.role}</div>
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="p-4 space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xs text-xs uppercase tracking-wider font-medium transition-colors ${
                    isActive
                      ? 'bg-[#A58B68] text-white font-semibold shadow-xs'
                      : 'text-stone-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Link to Public Website */}
      <div className="p-4 border-t border-white/10">
        <Link
          to="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xs text-xs uppercase tracking-wider text-stone-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span>Live Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  );
};
