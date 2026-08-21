import mongoose, { Schema, Document } from 'mongoose';
import { ITestimonial } from '@habique/shared';

export interface ITestimonialDocument extends Omit<ITestimonial, '_id' | 'id'>, Document {}

const TestimonialSchema = new Schema<ITestimonialDocument>(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    project: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    quote: {
      type: String,
      required: [true, 'Quote text is required'],
      trim: true,
    },
    image: {
      type: String,
      default: '',
    },
    videoUrl: {
      type: String,
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5,
    },
    published: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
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

TestimonialSchema.index({ published: 1, order: 1 });

export const Testimonial = mongoose.model<ITestimonialDocument>('Testimonial', TestimonialSchema);
