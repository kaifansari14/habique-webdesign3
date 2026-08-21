import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { aiApi } from '../../api/ai.api';
import { IAIGeneration } from '@habique/shared';
import { Loader2, Sparkles, ExternalLink } from 'lucide-react';

export const AdminAIGenerationsPage: React.FC = () => {
  const [generations, setGenerations] = useState<IAIGeneration[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchGenerations = async () => {
      try {
        const res = await aiApi.getAll({ limit: 50 });
        if (res.data) setGenerations(res.data);
      } catch (err) {
        console.error('Failed to load AI generations:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGenerations();
  }, []);

  return (
    <div className="space-y-8">
      <AdminHeader title="AI Studio Visualizations Log" />

      <p className="text-xs text-stone-500">
        Review generated interior concepts created by platform visitors, prompt parameters, and execution statuses.
      </p>

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading AI generation audit log...</span>
        </div>
      ) : generations.length === 0 ? (
        <div className="py-20 text-center text-stone-500 text-xs bg-white border border-stone-200 rounded-sm">
          No AI concepts generated yet. Test the AI Design Studio on the public site!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generations.map((gen) => (
            <div key={gen._id || gen.id} className="bg-white rounded-sm border border-stone-200 overflow-hidden shadow-xs space-y-4 p-4">
              <div className="grid grid-cols-2 gap-2">
                <div className="aspect-square bg-stone-100 rounded-xs overflow-hidden">
                  <span className="text-[9px] uppercase tracking-wider block bg-black/60 text-white px-1.5 py-0.5 text-center">
                    Original
                  </span>
                  <img src={gen.inputImage} alt="Input" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square bg-stone-900 rounded-xs overflow-hidden">
                  <span className="text-[9px] uppercase tracking-wider block bg-[#A58B68] text-white px-1.5 py-0.5 text-center">
                    AI Output
                  </span>
                  {gen.resultImage ? (
                    <img src={gen.resultImage} alt="Output" className="w-full h-full object-cover" />
                  ) : (
                    <div className="h-full flex items-center justify-center text-[10px] text-stone-400">
                      Processing...
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-stone-900">{gen.roomType}</span>
                  <span className={`px-2 py-0.5 rounded-xs text-[10px] uppercase font-mono ${gen.status === 'completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {gen.status}
                  </span>
                </div>
                <div className="text-stone-500 text-[11px]">
                  Style: <strong>{gen.style}</strong> | Palette: <strong>{gen.colourPreference}</strong>
                </div>
                {gen.prompt && (
                  <p className="text-[11px] text-stone-600 bg-stone-50 p-2 rounded-xs border border-stone-200 mt-2">
                    &ldquo;{gen.prompt}&rdquo;
                  </p>
                )}
                <div className="text-[10px] text-stone-400 font-mono pt-2">
                  {gen.createdAt ? new Date(gen.createdAt).toLocaleString() : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
