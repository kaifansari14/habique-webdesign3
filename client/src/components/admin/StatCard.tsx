import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, trend }) => {
  return (
    <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-xs flex items-start justify-between">
      <div>
        <span className="text-xs uppercase tracking-wider font-semibold text-stone-500 block mb-1">
          {title}
        </span>
        <div className="text-3xl font-serif text-stone-900 font-normal">
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-stone-500 mt-2 font-medium">
            {subtitle}
          </p>
        )}
        {trend && (
          <span className="inline-block text-[11px] font-semibold text-emerald-700 mt-2">
            {trend}
          </span>
        )}
      </div>

      <div className="w-12 h-12 rounded-sm bg-stone-100 text-stone-800 flex items-center justify-center shrink-0">
        {icon}
      </div>
    </div>
  );
};
