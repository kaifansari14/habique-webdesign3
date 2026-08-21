import { Router } from 'express';
import { ServiceController } from '../controllers/service.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { serviceSchema } from '../validators/index.js';

const router = Router();

router.get('/', ServiceController.getAll);
router.get('/:slug', ServiceController.getBySlug);

// Admin routes
router.post('/', authenticate, requireRole(['admin', 'editor']), validateRequest(serviceSchema), ServiceController.create);
router.patch('/:id', authenticate, requireRole(['admin', 'editor']), ServiceController.update);
router.delete('/:id', authenticate, requireRole(['admin']), ServiceController.delete);

export default router;
