import mongoose, { Schema, Document } from 'mongoose';

export interface IMaterialDocument extends Document {
  name: string;
  category: string;
  texture: string;
  image: string;
  description: string;
  finish?: string;
  featured: boolean;
  order: number;
}

const MaterialSchema = new Schema<IMaterialDocument>(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    texture: { type: String, default: '' },
    image: { type: String, required: true },
    description: { type: String, required: true },
    finish: { type: String, default: '' },
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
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

MaterialSchema.index({ category: 1, order: 1 });

export const Material = mongoose.model<IMaterialDocument>('Material', MaterialSchema);
