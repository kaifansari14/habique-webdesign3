import { Router } from 'express';
import { AIController } from '../controllers/ai.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { aiLimiter } from '../middleware/rateLimiter.js';
import { aiGenerationSchema } from '../validators/index.js';

const router = Router();

router.post('/generations', aiLimiter, validateRequest(aiGenerationSchema), AIController.generateConcept);
router.get('/generations/:id', AIController.getGenerationStatus);
router.get('/generations', authenticate, requireRole(['admin', 'manager']), AIController.getAllGenerations);

export default router;
