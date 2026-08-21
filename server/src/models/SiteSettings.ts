import mongoose, { Schema, Document } from 'mongoose';
import { ISiteSettings } from '@habique/shared';

export interface ISiteSettingsDocument extends Omit<ISiteSettings, '_id'>, Document {}

const SiteSettingsSchema = new Schema<ISiteSettingsDocument>(
  {
    brandName: {
      type: String,
      default: 'HABIQUE',
    },
    tagline: {
      type: String,
      default: 'Unique Habitats. Thoughtfully Designed.',
    },
    phone: {
      type: String,
      default: '+1 (555) 234-8900',
    },
    whatsapp: {
      type: String,
      default: '+15552348900',
    },
    email: {
      type: String,
      default: 'studio@habique.com',
    },
    address: {
      type: String,
      default: '742 Evergreen Terrace, Design District, Suite 400',
    },
    city: {
      type: String,
      default: 'San Francisco, CA 94103',
    },
    country: {
      type: String,
      default: 'United States',
    },
    instagram: {
      type: String,
      default: 'https://instagram.com/habiquestudio',
    },
    facebook: {
      type: String,
      default: 'https://facebook.com/habiquestudio',
    },
    linkedin: {
      type: String,
      default: 'https://linkedin.com/company/habique',
    },
    pinterest: {
      type: String,
      default: 'https://pinterest.com/habique',
    },
    googleMapsUrl: {
      type: String,
      default: 'https://maps.google.com',
    },
    logo: {
      type: String,
      default: '',
    },
    favicon: {
      type: String,
      default: '',
    },
    heroContent: {
      badge: { type: String, default: 'ARCHITECTURE & BESPOKE INTERIORS' },
      headline: { type: String, default: 'YOUR SPACE. YOUR STORY.' },
      subheading: {
        type: String,
        default: 'Architecture, interiors and turnkey execution crafted around the way you live, work and experience space.',
      },
      primaryCtaText: { type: String, default: 'Start Your Project' },
      secondaryCtaText: { type: String, default: 'Explore Projects' },
      heroImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
      },
      heroVideo: { type: String },
    },
    editorialIntro: {
      headline: { type: String, default: 'WE CREATE HABITATS, NOT JUST INTERIORS.' },
      subheadline: {
        type: String,
        default: 'At Habique, every residence and commercial space is conceived as a tactile conversation between light, material, volume, and the human condition.',
      },
      description: {
        type: String,
        default: 'We unify architectural rigour with bespoke artisanal craftsmanship. From initial concept sketch to final turnkey handover, our multidisciplinary team coordinates every nuance of structure, cabinetry, lighting, and materiality with unwavering attention to detail.',
      },
      pillars: [
        {
          number: { type: String, default: '01' },
          title: { type: String, default: 'Architecture' },
          description: { type: String, default: 'Site-responsive structural design, fluid spatial zoning, and timeless monolithic silhouettes.' },
          image: { type: String, default: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop' },
        },
        {
          number: { type: String, default: '02' },
          title: { type: String, default: 'Interior Design' },
          description: { type: String, default: 'Bespoke joinery, tailored palettes, curated lighting, and tactile material compositions.' },
          image: { type: String, default: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop' },
        },
        {
          number: { type: String, default: '03' },
          title: { type: String, default: 'Execution' },
          description: { type: String, default: 'Turnkey fabrication, millimeter precision engineering, and disciplined on-site craftsmanship.' },
          image: { type: String, default: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop' },
        },
        {
          number: { type: String, default: '04' },
          title: { type: String, default: 'Project Management' },
          description: { type: String, default: 'Transparent milestone scheduling, stringent quality benchmarks, and stress-free handover.' },
          image: { type: String, default: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop' },
        },
      ],
    },
    announcementBar: {
      enabled: { type: Boolean, default: false },
      text: { type: String, default: 'Accepting select new commissions for 2026/2027.' },
      link: { type: String, default: '/contact' },
    },
    stats: [
      { label: { type: String, default: 'Projects Delivered' }, value: { type: String, default: '120' }, suffix: { type: String, default: '+' } },
      { label: { type: String, default: 'Square Feet Crafted' }, value: { type: String, default: '350' }, suffix: { type: String, default: 'k+' } },
      { label: { type: String, default: 'Design Disciplines' }, value: { type: String, default: '100' }, suffix: { type: String, default: '%' } },
      { label: { type: String, default: 'On-Time Execution' }, value: { type: String, default: '98' }, suffix: { type: String, default: '%' } },
    ],
    seoDefaults: {
      siteTitle: { type: String, default: 'Habique | Architecture & Bespoke Interior Design Studio' },
      titleTemplate: { type: String, default: '%s | Habique' },
      defaultDescription: {
        type: String,
        default: 'Habique is a premier architecture, bespoke interior design, and turnkey execution studio crafting timeless habitats.',
      },
      defaultKeywords: {
        type: [String],
        default: ['architecture', 'interior design', 'bespoke interiors', 'turnkey execution', 'luxury homes', 'villa design'],
      },
      ogImage: {
        type: String,
        default: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_, ret) {
        ret.id = ret._id;
        return ret;
      },
    },
  }
);

export const SiteSettings = mongoose.model<ISiteSettingsDocument>('SiteSettings', SiteSettingsSchema);
