import { Request, Response, NextFunction } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import { ENV } from '../config/env.js';

export class UploadController {
  public static async uploadImage(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.file) {
        res.status(400).json({
          success: false,
          message: 'No image file uploaded.',
          code: 'FILE_MISSING',
        });
        return;
      }

      // Check if Cloudinary is configured
      if (ENV.CLOUDINARY_CLOUD_NAME && ENV.CLOUDINARY_API_KEY && ENV.CLOUDINARY_API_SECRET) {
        try {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'habique_studio',
            quality: 'auto:good',
            fetch_format: 'auto',
          });

          // Remove local file after successful upload to cloud
          fs.unlink(req.file.path, () => {});

          res.status(200).json({
            success: true,
            message: 'Image uploaded to Cloudinary successfully.',
            data: {
              url: result.secure_url,
              publicId: result.public_id,
              format: result.format,
              width: result.width,
              height: result.height,
            },
          });
          return;
        } catch (cloudErr) {
          console.warn('Cloudinary upload failed, using local file URL fallback:', cloudErr);
        }
      }

      // Fallback: Local upload server URL
      const host = req.get('host');
      const protocol = req.protocol;
      const fileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

      res.status(200).json({
        success: true,
        message: 'Image saved to local storage.',
        data: {
          url: fileUrl,
          filename: req.file.filename,
          size: req.file.size,
          mimetype: req.file.mimetype,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}
