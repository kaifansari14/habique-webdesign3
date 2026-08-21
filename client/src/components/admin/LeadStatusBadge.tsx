import React from 'react';
import { LeadStatus } from '@habique/shared';

const statusStyles: Record<LeadStatus, { bg: string; text: string; label: string }> = {
  new: { bg: 'bg-blue-100 text-blue-800 border-blue-200', text: 'text-blue-800', label: 'New' },
  contacted: { bg: 'bg-amber-100 text-amber-800 border-amber-200', text: 'text-amber-800', label: 'Contacted' },
  qualified: { bg: 'bg-purple-100 text-purple-800 border-purple-200', text: 'text-purple-800', label: 'Qualified' },
  site_visit: { bg: 'bg-indigo-100 text-indigo-800 border-indigo-200', text: 'text-indigo-800', label: 'Site Visit' },
  proposal: { bg: 'bg-orange-100 text-orange-800 border-orange-200', text: 'text-orange-800', label: 'Proposal Sent' },
  won: { bg: 'bg-emerald-100 text-emerald-800 border-emerald-200', text: 'text-emerald-800', label: 'Won / Commissioned' },
  lost: { bg: 'bg-stone-200 text-stone-700 border-stone-300', text: 'text-stone-700', label: 'Archived / Lost' },
};

export const LeadStatusBadge: React.FC<{ status: LeadStatus }> = ({ status }) => {
  const config = statusStyles[status] || { bg: 'bg-stone-100 text-stone-800 border-stone-200', label: status };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-xs text-[11px] font-semibold uppercase tracking-wider border ${config.bg}`}
    >
      {config.label}
    </span>
  );
};
