import mongoose, { Schema, Document } from 'mongoose';
import { IFAQ } from '@habique/shared';

export interface IFAQDocument extends Omit<IFAQ, '_id' | 'id'>, Document {}

const FAQSchema = new Schema<IFAQDocument>(
  {
    question: {
      type: String,
      required: [true, 'Question is required'],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, 'Answer is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['General', 'Process', 'Pricing', 'Materials', 'Execution', 'AI Studio'],
      default: 'General',
    },
    order: {
      type: Number,
      default: 0,
    },
    published: {
      type: Boolean,
      default: true,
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

FAQSchema.index({ category: 1, published: 1, order: 1 });

export const FAQ = mongoose.model<IFAQDocument>('FAQ', FAQSchema);
