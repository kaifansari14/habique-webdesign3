import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ISiteSettings } from '@habique/shared';
import { settingsApi } from '../api/settings.api';

// Default fallback settings
const defaultSettings: ISiteSettings = {
  brandName: 'HABIQUE',
  tagline: 'Unique Habitats. Thoughtfully Designed.',
  phone: '+1 (555) 234-8900',
  whatsapp: '+15552348900',
  email: 'studio@habique.com',
  address: '742 Evergreen Terrace, Design District, Suite 400',
  city: 'San Francisco, CA 94103',
  country: 'United States',
  instagram: 'https://instagram.com/habiquestudio',
  facebook: 'https://facebook.com/habiquestudio',
  linkedin: 'https://linkedin.com/company/habique',
  pinterest: 'https://pinterest.com/habique',
  googleMapsUrl: 'https://maps.google.com',
  heroContent: {
    badge: 'ARCHITECTURE & BESPOKE INTERIORS',
    headline: 'YOUR SPACE. YOUR STORY.',
    subheading:
      'Architecture, interiors and turnkey execution crafted around the way you live, work and experience space.',
    primaryCtaText: 'Start Your Project',
    secondaryCtaText: 'Explore Projects',
    heroImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
  },
  editorialIntro: {
    headline: 'WE CREATE HABITATS, NOT JUST INTERIORS.',
    subheadline:
      'At Habique, every residence and commercial space is conceived as a tactile conversation between light, material, volume, and the human condition.',
    description:
      'We unify architectural rigour with bespoke artisanal craftsmanship. From initial concept sketch to final turnkey handover, our multidisciplinary team coordinates every nuance of structure, cabinetry, lighting, and materiality with unwavering attention to detail.',
    pillars: [
      {
        number: '01',
        title: 'Architecture',
        description:
          'Site-responsive structural design, fluid spatial zoning, and timeless monolithic silhouettes.',
        image:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop',
      },
      {
        number: '02',
        title: 'Interior Design',
        description:
          'Bespoke joinery, tailored palettes, curated lighting, and tactile material compositions.',
        image:
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
      },
      {
        number: '03',
        title: 'Execution',
        description:
          'Turnkey fabrication, millimeter precision engineering, and disciplined on-site craftsmanship.',
        image:
          'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
      },
      {
        number: '04',
        title: 'Project Management',
        description:
          'Transparent milestone scheduling, stringent quality benchmarks, and stress-free handover.',
        image:
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop',
      },
    ],
  },
  announcementBar: {
    enabled: false,
    text: 'Accepting select new commissions for 2026/2027.',
    link: '/contact',
  },
  stats: [
    { label: 'Projects Delivered', value: '120', suffix: '+' },
    { label: 'Square Feet Crafted', value: '350', suffix: 'k+' },
    { label: 'Design Disciplines', value: '100', suffix: '%' },
    { label: 'On-Time Execution', value: '98', suffix: '%' },
  ],
  seoDefaults: {
    siteTitle: 'Habique | Architecture & Bespoke Interior Design Studio',
    titleTemplate: '%s | Habique',
    defaultDescription:
      'Habique is a premier architecture, bespoke interior design, and turnkey execution studio crafting timeless habitats.',
    defaultKeywords: [
      'architecture',
      'interior design',
      'bespoke interiors',
      'turnkey execution',
      'luxury homes',
      'villa design',
    ],
    ogImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
  },
};

interface SettingsContextValue {
  settings: ISiteSettings;
  isLoading: boolean;
  refreshSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<ISiteSettings>) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ISiteSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchSettings = useCallback(async () => {
    try {
      const data = await settingsApi.getSettings();
      if (data) {
        setSettings({ ...defaultSettings, ...data });
      }
    } catch {
      // Fallback silently to defaults if server unavailable
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (newSettings: Partial<ISiteSettings>) => {
    const updated = await settingsApi.updateSettings(newSettings);
    setSettings((prev) => ({ ...prev, ...updated }));
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        isLoading,
        refreshSettings: fetchSettings,
        updateSettings,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextValue => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
