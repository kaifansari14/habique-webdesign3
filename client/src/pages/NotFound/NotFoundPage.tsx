import React from 'react';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-24">
      <span className="font-mono text-sm uppercase tracking-[0.3em] text-[#A58B68] font-semibold mb-2">
        404 — Void
      </span>
      <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#171717] uppercase mb-4 font-light">
        Space Not Found
      </h1>
      <p className="text-sm sm:text-base text-[#6B675F] max-w-md mb-8 leading-relaxed">
        The architectural page you are looking for has been relocated or does not exist within the Habique portfolio.
      </p>
      <Button to="/" variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
        Return to Home Experience
      </Button>
    </div>
  );
};
