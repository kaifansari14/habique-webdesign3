import { useState, useEffect } from 'react';
import { ILeadUTM } from '@habique/shared';

export const useUTM = (): ILeadUTM => {
  const [utm, setUtm] = useState<ILeadUTM>({});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const utmData: ILeadUTM = {
      utm_source: params.get('utm_source') || undefined,
      utm_medium: params.get('utm_medium') || undefined,
      utm_campaign: params.get('utm_campaign') || undefined,
      utm_content: params.get('utm_content') || undefined,
      referrer: document.referrer || undefined,
      landingPage: window.location.pathname,
    };

    setUtm(utmData);
  }, []);

  return utm;
};
