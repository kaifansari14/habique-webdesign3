import { Request, Response, NextFunction } from 'express';
import { SiteSettings } from '../models/SiteSettings.js';

export class SettingsController {
  public static async getSettings(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let settings = await SiteSettings.findOne();

      if (!settings) {
        settings = await SiteSettings.create({});
      }

      res.status(200).json({
        success: true,
        data: settings,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async updateSettings(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      let settings = await SiteSettings.findOne();

      if (!settings) {
        settings = await SiteSettings.create(req.body);
      } else {
        Object.assign(settings, req.body);
        await settings.save();
      }

      res.status(200).json({
        success: true,
        message: 'Website settings updated successfully.',
        data: settings,
      });
    } catch (error) {
      next(error);
    }
  }
}
