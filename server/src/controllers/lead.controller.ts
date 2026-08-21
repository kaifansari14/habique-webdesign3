import { Request, Response, NextFunction } from 'express';
import { Lead } from '../models/Lead.js';
import { EmailService } from '../services/email/email.service.js';
import { AuthRequest } from '../middleware/auth.js';

export class LeadController {
  /**
   * Public lead creation (from contact form, cost estimator, AI studio, or WhatsApp)
   */
  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // 1. Persist to database FIRST (critical rule: never lose lead if email fails)
      const lead = await Lead.create(req.body);

      // 2. Dispatch emails asynchronously in the background
      EmailService.sendLeadNotification(lead.toObject() as any).catch((err) =>
        console.error('Async admin lead notification failed:', err)
      );
      EmailService.sendLeadConfirmation(lead.toObject() as any).catch((err) =>
        console.error('Async client lead confirmation failed:', err)
      );

      res.status(201).json({
        success: true,
        message: 'Your enquiry has been received. Our design director will review your project and contact you shortly.',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Admin: Get all leads with search, filter, status, pagination
   */
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { status, source, search, page = '1', limit = '50', sort = '-createdAt' } = req.query;

      const filter: Record<string, any> = {};

      if (status && status !== 'all') {
        filter.status = status;
      }

      if (source && source !== 'all') {
        filter.source = source;
      }

      if (search && typeof search === 'string' && search.trim() !== '') {
        const regex = new RegExp(search.trim(), 'i');
        filter.$or = [
          { name: regex },
          { email: regex },
          { phone: regex },
          { location: regex },
          { projectType: regex },
        ];
      }

      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const [leads, total] = await Promise.all([
        Lead.find(filter).sort(sort as string).skip(skip).limit(limitNum),
        Lead.countDocuments(filter),
      ]);

      // Calculate stats for admin dashboard summary
      const statusCounts = await Lead.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]);

      res.status(200).json({
        success: true,
        data: leads,
        stats: statusCounts,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const lead = await Lead.findById(id);

      if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found', code: 'LEAD_NOT_FOUND' });
        return;
      }

      res.status(200).json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }

  public static async updateStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status, assignedTo } = req.body;

      const updateData: any = { status };
      if (assignedTo !== undefined) {
        updateData.assignedTo = assignedTo;
      }

      const lead = await Lead.findByIdAndUpdate(id, updateData, { new: true });

      if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Lead status updated to ${status}.`,
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async addNote(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { note } = req.body;
      const author = req.user ? req.user.name : 'Admin';

      const lead = await Lead.findByIdAndUpdate(
        id,
        {
          $push: {
            notes: {
              note,
              author,
              createdAt: new Date(),
            },
          },
        },
        { new: true }
      );

      if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Note added to lead timeline.',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const lead = await Lead.findByIdAndDelete(id);

      if (!lead) {
        res.status(404).json({ success: false, message: 'Lead not found' });
        return;
      }

      res.status(200).json({ success: true, message: 'Lead record removed.' });
    } catch (error) {
      next(error);
    }
  }

  public static async exportCSV(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const leads = await Lead.find().sort('-createdAt');

      const headers = ['ID', 'Name', 'Phone', 'Email', 'Project Type', 'Location', 'Area', 'Budget', 'Status', 'Source', 'Created At'];
      const rows = leads.map((l) => [
        l._id.toString(),
        `"${l.name.replace(/"/g, '""')}"`,
        `"${l.phone}"`,
        `"${l.email}"`,
        `"${(l.projectType || '').replace(/"/g, '""')}"`,
        `"${(l.location || '').replace(/"/g, '""')}"`,
        l.area || '',
        `"${(l.budget || '').replace(/"/g, '""')}"`,
        l.status,
        l.source,
        l.createdAt ? l.createdAt.toString() : '',
      ]);

      const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="habique-leads.csv"');
      res.status(200).send(csvContent);
    } catch (error) {
      next(error);
    }
  }
}
