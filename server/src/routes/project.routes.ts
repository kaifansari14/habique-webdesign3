import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { projectSchema } from '../validators/index.js';

const router = Router();

router.get('/', ProjectController.getAll);
router.get('/:slug', ProjectController.getBySlug);

// Admin routes
router.post('/', authenticate, requireRole(['admin', 'manager', 'editor']), validateRequest(projectSchema), ProjectController.create);
router.patch('/:id', authenticate, requireRole(['admin', 'manager', 'editor']), ProjectController.update);
router.delete('/:id', authenticate, requireRole(['admin', 'manager']), ProjectController.delete);

export default router;
