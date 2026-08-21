import { Request, Response, NextFunction } from 'express';
import { Testimonial } from '../models/Testimonial.js';

export class TestimonialController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { published } = req.query;
      const filter: Record<string, any> = {};

      if (published !== undefined) {
        filter.published = published === 'true';
      } else if (!req.headers.authorization) {
        filter.published = true;
      }

      const testimonials = await Testimonial.find(filter).sort('order createdAt');

      res.status(200).json({
        success: true,
        data: testimonials,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const testimonial = await Testimonial.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Testimonial created successfully.',
        data: testimonial,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const testimonial = await Testimonial.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!testimonial) {
        res.status(404).json({ success: false, message: 'Testimonial not found' });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Testimonial updated successfully.',
        data: testimonial,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const testimonial = await Testimonial.findByIdAndDelete(id);

      if (!testimonial) {
        res.status(404).json({ success: false, message: 'Testimonial not found' });
        return;
      }

      res.status(200).json({ success: true, message: 'Testimonial deleted successfully.' });
    } catch (error) {
      next(error);
    }
  }
}
