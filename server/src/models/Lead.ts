import mongoose, { Schema, Document } from 'mongoose';
import { ILead, LeadStatus, LeadSource } from '@habique/shared';

export interface ILeadDocument extends Omit<ILead, '_id' | 'id'>, Document {}

const LeadNoteSchema = new Schema({
  note: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  createdAt: { type: Date, default: Date.now },
});

const LeadSchema = new Schema<ILeadDocument>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },
    projectType: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
    },
    area: {
      type: Number,
    },
    budget: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },
    source: {
      type: String,
      enum: ['contact_form', 'estimator', 'ai_studio', 'whatsapp', 'direct', 'referral'] as LeadSource[],
      default: 'contact_form',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'site_visit', 'proposal', 'won', 'lost'] as LeadStatus[],
      default: 'new',
    },
    notes: [LeadNoteSchema],
    assignedTo: {
      type: String,
      default: '',
    },
    utm: {
      utm_source: String,
      utm_medium: String,
      utm_campaign: String,
      utm_content: String,
      referrer: String,
      landingPage: String,
    },
    estimatorDetails: {
      propertyType: String,
      area: Number,
      designPreference: String,
      city: String,
      estimatedCostRange: {
        min: Number,
        max: Number,
      },
      breakdown: {
        civil: Number,
        woodwork: Number,
        electrical: Number,
        finishes: Number,
        furniture: Number,
        designFee: Number,
      },
    },
    aiDetails: {
      generationId: String,
      roomType: String,
      style: String,
      colourPreference: String,
      inputImage: String,
      resultImage: String,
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

// Indexed fields as per specification
LeadSchema.index({ email: 1 });
LeadSchema.index({ phone: 1 });
LeadSchema.index({ status: 1 });
LeadSchema.index({ createdAt: -1 });

export const Lead = mongoose.model<ILeadDocument>('Lead', LeadSchema);
