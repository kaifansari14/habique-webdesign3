import mongoose, { Schema, Document } from 'mongoose';
import { IConsultation, ConsultationType, ConsultationStatus } from '@habique/shared';

export interface IConsultationDocument extends Omit<IConsultation, '_id' | 'id'>, Document {}

const ConsultationSchema = new Schema<IConsultationDocument>(
  {
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead' },
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], trim: true, lowercase: true },
    phone: { type: String, required: [true, 'Phone number is required'], trim: true },
    preferredDate: { type: String, required: [true, 'Preferred date is required'] },
    preferredTime: { type: String, required: [true, 'Preferred time is required'] },
    consultationType: {
      type: String,
      enum: ['Virtual Consultation', 'Studio Meeting', 'On-Site Evaluation'] as ConsultationType[],
      default: 'Virtual Consultation',
    },
    projectBrief: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'rescheduled', 'completed', 'cancelled'] as ConsultationStatus[],
      default: 'pending',
    },
    notes: { type: String, default: '' },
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

ConsultationSchema.index({ createdAt: -1 });
ConsultationSchema.index({ status: 1 });

export const Consultation = mongoose.model<IConsultationDocument>('Consultation', ConsultationSchema);
