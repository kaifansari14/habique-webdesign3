import { Request, Response, NextFunction } from 'express';
import { Consultation } from '../models/Consultation.js';
import { Lead } from '../models/Lead.js';
import { EmailService } from '../services/email/email.service.js';

export class ConsultationController {
  public static async requestConsultation(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const consultationData = req.body;

      // Check if lead exists or create new lead
      let leadId = consultationData.leadId;
      if (!leadId && consultationData.email) {
        const lead = await Lead.create({
          name: consultationData.name,
          email: consultationData.email,
          phone: consultationData.phone,
          projectType: `Consultation (${consultationData.consultationType})`,
          message: consultationData.projectBrief || `Requested consultation for ${consultationData.preferredDate} at ${consultationData.preferredTime}`,
          source: 'contact_form',
          status: 'qualified',
        });
        leadId = lead._id;
      }

      const consultation = await Consultation.create({
        ...consultationData,
        leadId,
      });

      // Send confirmation email
      EmailService.sendConsultationConfirmation(consultation.toObject() as any).catch((err) =>
        console.error('Async consultation confirmation failed:', err)
      );

      res.status(201).json({
        success: true,
        message: 'Your design consultation request has been received. We will confirm your appointment via email.',
        data: consultation,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status } = req.query;
      const filter: Record<string, any> = {};
      if (status && status !== 'all') {
        filter.status = status;
      }

      const consultations = await Consultation.find(filter).populate('leadId').sort('-createdAt');

      res.status(200).json({
        success: true,
        data: consultations,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;

      const consultation = await Consultation.findByIdAndUpdate(
        id,
        { status, ...(notes !== undefined ? { notes } : {}) },
        { new: true }
      );

      if (!consultation) {
        res.status(404).json({ success: false, message: 'Consultation not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Consultation updated successfully.',
        data: consultation,
      });
    } catch (error) {
      next(error);
    }
  }
}
