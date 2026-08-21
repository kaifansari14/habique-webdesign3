import { Request, Response, NextFunction } from 'express';
import { FAQ } from '../models/FAQ.js';

export class FAQController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { category, published } = req.query;
      const filter: Record<string, any> = {};

      if (category && category !== 'All') {
        filter.category = category;
      }

      if (published !== undefined) {
        filter.published = published === 'true';
      } else if (!req.headers.authorization) {
        filter.published = true;
      }

      const faqs = await FAQ.find(filter).sort('order createdAt');

      res.status(200).json({
        success: true,
        data: faqs,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const faq = await FAQ.create(req.body);
      res.status(201).json({
        success: true,
        message: 'FAQ entry created successfully.',
        data: faq,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const faq = await FAQ.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!faq) {
        res.status(404).json({ success: false, message: 'FAQ not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'FAQ entry updated successfully.',
        data: faq,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const faq = await FAQ.findByIdAndDelete(id);

      if (!faq) {
        res.status(404).json({ success: false, message: 'FAQ not found' });
        return;
      }

      res.status(200).json({ success: true, message: 'FAQ entry deleted successfully.' });
    } catch (error) {
      next(error);
    }
  }
}
