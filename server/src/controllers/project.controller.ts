import { Request, Response, NextFunction } from 'express';
import { Project } from '../models/Project.js';

// Helper to generate URL-safe slugs
const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class ProjectController {
  public static async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { category, search, featured, published, page = '1', limit = '50', sort = '-order -createdAt' } = req.query;

      const filter: Record<string, any> = {};

      if (category && category !== 'All') {
        filter.category = category;
      }

      if (featured !== undefined) {
        filter.featured = featured === 'true';
      }

      if (published !== undefined) {
        filter.published = published === 'true';
      } else if (!req.headers.authorization) {
        // Public request: only show published
        filter.published = true;
      }

      if (search && typeof search === 'string' && search.trim() !== '') {
        const searchRegex = new RegExp(search.trim(), 'i');
        filter.$or = [
          { title: searchRegex },
          { location: searchRegex },
          { description: searchRegex },
          { scope: searchRegex },
        ];
      }

      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const [projects, total] = await Promise.all([
        Project.find(filter).sort(sort as string).skip(skip).limit(limitNum),
        Project.countDocuments(filter),
      ]);

      res.status(200).json({
        success: true,
        data: projects,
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

  public static async getBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { slug } = req.params;
      const project = await Project.findOne({ slug });

      if (!project) {
        res.status(404).json({
          success: false,
          message: 'Project not found.',
          code: 'PROJECT_NOT_FOUND',
        });
        return;
      }

      // Fetch related projects in same category
      const related = await Project.find({
        category: project.category,
        _id: { $ne: project._id },
        published: true,
      })
        .limit(3)
        .select('title slug category coverImage location year');

      res.status(200).json({
        success: true,
        data: {
          project,
          related,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const projectData = { ...req.body };
      if (!projectData.slug) {
        projectData.slug = generateSlug(projectData.title);
      }

      // Ensure unique slug
      let slugExists = await Project.findOne({ slug: projectData.slug });
      let counter = 1;
      const baseSlug = projectData.slug;
      while (slugExists) {
        projectData.slug = `${baseSlug}-${counter}`;
        slugExists = await Project.findOne({ slug: projectData.slug });
        counter++;
      }

      const project = await Project.create(projectData);

      res.status(201).json({
        success: true,
        message: 'Project created successfully.',
        data: project,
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

      const project = await Project.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      if (!project) {
        res.status(404).json({
          success: false,
          message: 'Project not found.',
          code: 'PROJECT_NOT_FOUND',
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Project updated successfully.',
        data: project,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const project = await Project.findByIdAndDelete(id);

      if (!project) {
        res.status(404).json({
          success: false,
          message: 'Project not found.',
          code: 'PROJECT_NOT_FOUND',
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Project deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  }
}
