import mongoose, { Schema, Document } from 'mongoose';
import { IService } from '@habique/shared';

export interface IServiceDocument extends Omit<IService, '_id' | 'id'>, Document {}

const ServiceProcessStepSchema = new Schema({
  step: { type: Schema.Types.Mixed, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  deliverables: [{ type: String }],
  duration: { type: String },
});

const ServiceSchema = new Schema<IServiceDocument>(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Service slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
    },
    description: {
      type: String,
      required: [true, 'Full description is required'],
    },
    heroImage: {
      type: String,
      required: [true, 'Hero image is required'],
    },
    deliverables: {
      type: [String],
      default: [],
    },
    process: [ServiceProcessStepSchema],
    gallery: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: true,
    },
    published: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    seo: {
      title: String,
      description: String,
      keywords: [String],
      ogImage: String,
      canonicalUrl: String,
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

ServiceSchema.index({ published: 1, order: 1 });

export const Service = mongoose.model<IServiceDocument>('Service', ServiceSchema);
