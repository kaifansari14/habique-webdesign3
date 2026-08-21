import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { ArrowRight } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  const { settings } = useSettings();

  if (!settings.announcementBar || !settings.announcementBar.enabled) {
    return null;
  }

  return (
    <div className="bg-[#171717] text-[#F4F1EB] text-xs py-2 px-4 border-b border-white/10 text-center tracking-widest uppercase flex items-center justify-center gap-2">
      <span>{settings.announcementBar.text}</span>
      {settings.announcementBar.link && (
        <Link
          to={settings.announcementBar.link}
          className="text-[#A58B68] hover:text-white inline-flex items-center gap-1 font-semibold underline underline-offset-4"
        >
          Details <ArrowRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  );
};
