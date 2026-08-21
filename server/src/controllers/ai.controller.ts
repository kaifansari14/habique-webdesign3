import { Request, Response, NextFunction } from 'express';
import { AIGeneration } from '../models/AIGeneration.js';
import { AIProviderFactory } from '../services/ai/AIProviderFactory.js';
import { AuthRequest } from '../middleware/auth.js';

export class AIController {
  /**
   * Generates interior concept and persists generation audit record
   */
  public static async generateConcept(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { inputImage, roomType, style, colourPreference, prompt } = req.body;
      const userId = req.user?.id;

      // 1. Create generation record in 'processing' state
      const record = await AIGeneration.create({
        userId,
        inputImage,
        roomType,
        style,
        colourPreference,
        prompt,
        status: 'processing',
      });

      try {
        const provider = AIProviderFactory.getProvider();
        const result = await provider.generateInteriorConcept({
          inputImage,
          roomType,
          style,
          colourPreference,
          prompt,
        });

        // 2. Mark completed
        record.resultImage = result.resultImage;
        record.status = 'completed';
        record.completedAt = new Date().toISOString();
        await record.save();

        res.status(200).json({
          success: true,
          message: 'Interior concept visualized successfully.',
          data: {
            generationId: record._id,
            resultImage: result.resultImage,
            enhancedPrompt: result.enhancedPrompt,
            designNotes: result.designNotes,
            recommendedMaterials: result.recommendedMaterials,
            status: record.status,
          },
        });
      } catch (genError: any) {
        record.status = 'failed';
        record.errorMessage = genError.message || 'AI concept generation failed';
        await record.save();

        res.status(500).json({
          success: false,
          message: 'Unable to render AI concept. Please try a different room photograph or style.',
          code: 'AI_GENERATION_FAILED',
        });
      }
    } catch (error) {
      next(error);
    }
  }

  public static async getGenerationStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const record = await AIGeneration.findById(id);

      if (!record) {
        res.status(404).json({ success: false, message: 'Generation record not found' });
        return;
      }

      res.status(200).json({
        success: true,
        data: record,
      });
    } catch (error) {
      next(error);
    }
  }

  public static async getAllGenerations(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { page = '1', limit = '30' } = req.query;
      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const [records, total] = await Promise.all([
        AIGeneration.find().sort('-createdAt').skip(skip).limit(limitNum),
        AIGeneration.countDocuments(),
      ]);

      res.status(200).json({
        success: true,
        data: records,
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
}
