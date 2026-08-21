import React, { useEffect } from 'react';
import { CostEstimator } from '../../components/estimator/CostEstimator';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { updatePageSEO } from '../../utils/seo';

export const EstimatorPage: React.FC = () => {
  useEffect(() => {
    updatePageSEO({
      title: 'Interactive Project Cost Estimator',
      description: 'Calculate an indicative investment budget for your architecture, interior design, or turnkey fit-out project with Habique.',
    });
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Financial Clarity"
        title="Project Cost Estimator"
        subtitle="Configure your property type, square footage, and aesthetic tier to formulate an indicative architectural and execution investment range."
        align="center"
      />

      <div className="mt-8">
        <CostEstimator />
      </div>
    </div>
  );
};
