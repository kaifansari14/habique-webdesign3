import { Request, Response, NextFunction } from 'express';
import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';

const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class ServiceController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { published } = req.query;
      const filter: Record<string, any> = {};

      if (published !== undefined) {
        filter.published = published === 'true';
      } else if (!req.headers.authorization) {
        filter.published = true;
      }

      const services = await Service.find(filter).sort('order createdAt');

      res.status(200).json({
        success: true,
        data: services,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { slug } = req.params;
      const service = await Service.findOne({ slug });

      if (!service) {
        res.status(404).json({
          success: false,
          message: 'Service not found.',
          code: 'SERVICE_NOT_FOUND',
        });
        return;
      }

      // Find sample projects relevant to this service discipline
      const relatedProjects = await Project.find({ published: true })
        .limit(3)
        .select('title slug coverImage category location year');

      res.status(200).json({
        success: true,
        data: {
          service,
          relatedProjects,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const serviceData = { ...req.body };
      if (!serviceData.slug) {
        serviceData.slug = generateSlug(serviceData.title);
      }

      const service = await Service.create(serviceData);

      res.status(201).json({
        success: true,
        message: 'Service created successfully.',
        data: service,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updateData = { ...req.body };

      if (updateData.title && !updateData.slug) {
        updateData.slug = generateSlug(updateData.title);
      }

      const service = await Service.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      if (!service) {
        res.status(404).json({
          success: false,
          message: 'Service not found.',
          code: 'SERVICE_NOT_FOUND',
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Service updated successfully.',
        data: service,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const service = await Service.findByIdAndDelete(id);

      if (!service) {
        res.status(404).json({
          success: false,
          message: 'Service not found.',
          code: 'SERVICE_NOT_FOUND',
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Service deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  }
}
