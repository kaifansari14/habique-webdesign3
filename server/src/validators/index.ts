import { z } from 'zod';

// ==========================================
// AUTH VALIDATORS
// ==========================================

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['admin', 'manager', 'editor']).optional().default('editor'),
});

// ==========================================
// LEAD VALIDATORS
// ==========================================

export const createLeadSchema = z.object({
  name: z.string().min(2, 'Name is required and must be at least 2 characters'),
  phone: z.string().min(6, 'Valid phone number is required'),
  email: z.string().email('Valid email address is required'),
  projectType: z.string().optional(),
  location: z.string().optional(),
  area: z.number().optional().nullable(),
  budget: z.string().optional(),
  message: z.string().optional(),
  source: z.enum(['contact_form', 'estimator', 'ai_studio', 'whatsapp', 'direct', 'referral']).default('contact_form'),
  utm: z
    .object({
      utm_source: z.string().optional(),
      utm_medium: z.string().optional(),
      utm_campaign: z.string().optional(),
      utm_content: z.string().optional(),
      referrer: z.string().optional(),
      landingPage: z.string().optional(),
    })
    .optional(),
  estimatorDetails: z
    .object({
      propertyType: z.string(),
      area: z.number(),
      designPreference: z.string(),
      city: z.string(),
      estimatedCostRange: z.object({
        min: z.number(),
        max: z.number(),
      }),
      breakdown: z.record(z.any()).optional(),
    })
    .optional(),
  aiDetails: z
    .object({
      generationId: z.string().optional(),
      roomType: z.string().optional(),
      style: z.string().optional(),
      colourPreference: z.string().optional(),
      inputImage: z.string().optional(),
      resultImage: z.string().optional(),
    })
    .optional(),
});

export const updateLeadStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'qualified', 'site_visit', 'proposal', 'won', 'lost']),
  assignedTo: z.string().optional(),
});

export const addLeadNoteSchema = z.object({
  note: z.string().min(1, 'Note cannot be empty'),
  author: z.string().optional().default('Admin'),
});

// ==========================================
// PROJECT VALIDATORS
// ==========================================

export const projectSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().optional(),
  category: z.enum(['Residential', 'Villas', 'Apartments', 'Interiors', 'Commercial', 'Renovation']),
  location: z.string().min(2, 'Location is required'),
  year: z.union([z.number(), z.string()]),
  area: z.union([z.number(), z.string()]),
  scope: z.string().min(2, 'Scope is required'),
  status: z.enum(['Completed', 'In Progress', 'Concept']).default('Completed'),
  description: z.string().min(10, 'Description is required'),
  concept: z.string().optional().default(''),
  designApproach: z.string().optional().default(''),
  coverImage: z.string().url('Cover image must be a valid URL'),
  gallery: z.array(z.string()).default([]),
  beforeImage: z.string().optional(),
  afterImage: z.string().optional(),
  materials: z
    .array(
      z.object({
        name: z.string(),
        category: z.string(),
        description: z.string().optional(),
        image: z.string().optional(),
      })
    )
    .optional()
    .default([]),
  featured: z.boolean().optional().default(false),
  published: z.boolean().optional().default(true),
  clientStory: z.string().optional().default(''),
  order: z.number().optional().default(0),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      keywords: z.array(z.string()).optional(),
      ogImage: z.string().optional(),
      canonicalUrl: z.string().optional(),
    })
    .optional(),
});

// ==========================================
// SERVICE VALIDATORS
// ==========================================

export const serviceSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().optional(),
  shortDescription: z.string().min(10, 'Short description is required'),
  description: z.string().min(20, 'Full description is required'),
  heroImage: z.string().url('Hero image must be a valid URL'),
  deliverables: z.array(z.string()).default([]),
  process: z
    .array(
      z.object({
        step: z.union([z.string(), z.number()]),
        title: z.string(),
        description: z.string(),
        deliverables: z.array(z.string()).optional(),
        duration: z.string().optional(),
      })
    )
    .default([]),
  gallery: z.array(z.string()).default([]),
  featured: z.boolean().optional().default(true),
  published: z.boolean().optional().default(true),
  order: z.number().optional().default(0),
  seo: z.record(z.any()).optional(),
});

// ==========================================
// TESTIMONIAL VALIDATORS
// ==========================================

export const testimonialSchema = z.object({
  clientName: z.string().min(2, 'Client name is required'),
  project: z.string().min(2, 'Project is required'),
  location: z.string().min(2, 'Location is required'),
  quote: z.string().min(10, 'Quote must be at least 10 characters'),
  image: z.string().optional().default(''),
  videoUrl: z.string().optional(),
  rating: z.number().min(1).max(5).default(5),
  published: z.boolean().default(true),
  order: z.number().optional().default(0),
});

// ==========================================
// FAQ VALIDATORS
// ==========================================

export const faqSchema = z.object({
  question: z.string().min(5, 'Question is required'),
  answer: z.string().min(10, 'Answer is required'),
  category: z.enum(['General', 'Process', 'Pricing', 'Materials', 'Execution', 'AI Studio']).default('General'),
  order: z.number().optional().default(0),
  published: z.boolean().default(true),
});

// ==========================================
// AI GENERATION VALIDATORS
// ==========================================

export const aiGenerationSchema = z.object({
  inputImage: z.string().min(1, 'Input room image is required'),
  roomType: z.enum([
    'Living Room',
    'Bedroom',
    'Kitchen',
    'Bathroom',
    'Office',
    'Dining Room',
    'Balcony / Terrace',
    'Other',
  ]),
  style: z.enum([
    'Modern',
    'Minimal',
    'Luxury',
    'Contemporary',
    'Japandi',
    'Classic',
    'Industrial',
    'Mediterranean',
  ]),
  colourPreference: z.enum([
    'Warm Neutrals',
    'Earthy Ochre & Olive',
    'Monochromatic Charcoal',
    'Moody Walnut & Brass',
    'Coastal Cream & Soft Blue',
    'Biophilic Sage & Stone',
  ]),
  prompt: z.string().max(500, 'Additional notes cannot exceed 500 characters').optional(),
});

// ==========================================
// CONSULTATION VALIDATORS
// ==========================================

export const consultationSchema = z.object({
  leadId: z.string().optional(),
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(6, 'Valid phone is required'),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  consultationType: z
    .enum(['Virtual Consultation', 'Studio Meeting', 'On-Site Evaluation'])
    .default('Virtual Consultation'),
  projectBrief: z.string().optional(),
});
