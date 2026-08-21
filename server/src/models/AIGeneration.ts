import mongoose, { Schema, Document } from 'mongoose';
import { IAIGeneration, AIGenerationStatus, AIRoomType, AIStyle, AIColourPreference } from '@habique/shared';

export interface IAIGenerationDocument extends Omit<IAIGeneration, '_id' | 'id'>, Document {}

const AIGenerationSchema = new Schema<IAIGenerationDocument>(
  {
    userId: { type: String },
    inputImage: { type: String, required: [true, 'Input image is required'] },
    roomType: {
      type: String,
      required: [true, 'Room type is required'],
      enum: ['Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office', 'Dining Room', 'Balcony / Terrace', 'Other'] as AIRoomType[],
    },
    style: {
      type: String,
      required: [true, 'Style is required'],
      enum: ['Modern', 'Minimal', 'Luxury', 'Contemporary', 'Japandi', 'Classic', 'Industrial', 'Mediterranean'] as AIStyle[],
    },
    colourPreference: {
      type: String,
      required: [true, 'Colour preference is required'],
      enum: [
        'Warm Neutrals',
        'Earthy Ochre & Olive',
        'Monochromatic Charcoal',
        'Moody Walnut & Brass',
        'Coastal Cream & Soft Blue',
        'Biophilic Sage & Stone',
      ] as AIColourPreference[],
    },
    prompt: { type: String },
    resultImage: { type: String },
    status: {
      type: String,
      enum: ['queued', 'processing', 'completed', 'failed'] as AIGenerationStatus[],
      default: 'queued',
    },
    errorMessage: { type: String },
    leadId: { type: String },
    completedAt: { type: Date },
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

AIGenerationSchema.index({ createdAt: -1 });
AIGenerationSchema.index({ status: 1 });

export const AIGeneration = mongoose.model<IAIGenerationDocument>('AIGeneration', AIGenerationSchema);
