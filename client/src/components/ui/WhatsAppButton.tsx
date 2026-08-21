import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { analytics } from '../../utils/analytics';
import { useUTM } from '../../hooks/useUTM';

export const WhatsAppButton: React.FC = () => {
  const { settings } = useSettings();
  const utm = useUTM();
  const [showTooltip, setShowTooltip] = useState(false);

  const cleanNumber = (settings.whatsapp || '+1234567890').replace(/[^0-9+]/g, '');
  const campaignSuffix = utm.utm_campaign ? ` [Campaign: ${utm.utm_campaign}]` : '';
  const message = encodeURIComponent(`Hi Habique, I'd like to discuss an interior/architecture project.${campaignSuffix}`);
  const whatsappUrl = `https://wa.me/${cleanNumber.replace('+', '')}?text=${message}`;

  const handleClick = () => {
    analytics.track('whatsapp_clicked', {
      source: utm.utm_source || 'direct',
      campaign: utm.utm_campaign,
    });
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-end gap-3 group">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div className="bg-[#171717] text-[#F4F1EB] p-4 rounded-sm shadow-2xl border border-white/10 max-w-xs mb-2 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-semibold tracking-wider text-[#A58B68] uppercase">Studio Direct</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-stone-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-stone-300 leading-relaxed mb-3">
            Connect directly with Habique design partners on WhatsApp for rapid project queries.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className="block text-center py-2 px-3 bg-[#A58B68] text-white text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-[#8E7554] transition-colors"
          >
            Open WhatsApp
          </a>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        className="w-13 h-13 rounded-full bg-[#171717] hover:bg-[#A58B68] text-white flex items-center justify-center shadow-2xl border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Contact Habique on WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </div>
  );
};
