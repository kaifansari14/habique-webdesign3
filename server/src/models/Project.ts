import mongoose, { Schema, Document } from 'mongoose';
import { IProject, ProjectCategory } from '@habique/shared';

export interface IProjectDocument extends Omit<IProject, '_id' | 'id'>, Document {}

const ProjectMaterialSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String },
  image: { type: String },
});

const SEOSchema = new Schema({
  title: { type: String },
  description: { type: String },
  keywords: [{ type: String }],
  ogImage: { type: String },
  canonicalUrl: { type: String },
});

const ProjectSchema = new Schema<IProjectDocument>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Project slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Project category is required'],
      enum: ['Residential', 'Villas', 'Apartments', 'Interiors', 'Commercial', 'Renovation'] as ProjectCategory[],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    year: {
      type: Schema.Types.Mixed,
      required: [true, 'Year is required'],
    },
    area: {
      type: Schema.Types.Mixed,
      required: [true, 'Area is required'],
    },
    scope: {
      type: String,
      required: [true, 'Scope of work is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Completed', 'In Progress', 'Concept'],
      default: 'Completed',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    concept: {
      type: String,
      default: '',
    },
    designApproach: {
      type: String,
      default: '',
    },
    coverImage: {
      type: String,
      required: [true, 'Cover image URL is required'],
    },
    gallery: {
      type: [String],
      default: [],
    },
    beforeImage: {
      type: String,
    },
    afterImage: {
      type: String,
    },
    materials: [ProjectMaterialSchema],
    featured: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: true,
    },
    clientStory: {
      type: String,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
    seo: SEOSchema,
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

ProjectSchema.index({ category: 1, published: 1, order: 1 });
ProjectSchema.index({ featured: 1, published: 1 });

export const Project = mongoose.model<IProjectDocument>('Project', ProjectSchema);
