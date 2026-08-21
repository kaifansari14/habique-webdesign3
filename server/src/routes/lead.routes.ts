import { Router } from 'express';
import { LeadController } from '../controllers/lead.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { leadLimiter } from '../middleware/rateLimiter.js';
import { createLeadSchema, updateLeadStatusSchema, addLeadNoteSchema } from '../validators/index.js';

const router = Router();

// Public lead submission
router.post('/', leadLimiter, validateRequest(createLeadSchema), LeadController.create);

// Admin routes
router.get('/', authenticate, requireRole(['admin', 'manager']), LeadController.getAll);
router.get('/export', authenticate, requireRole(['admin', 'manager']), LeadController.exportCSV);
router.get('/:id', authenticate, requireRole(['admin', 'manager']), LeadController.getById);
router.patch('/:id', authenticate, requireRole(['admin', 'manager']), validateRequest(updateLeadStatusSchema), LeadController.updateStatus);
router.post('/:id/notes', authenticate, requireRole(['admin', 'manager']), validateRequest(addLeadNoteSchema), LeadController.addNote);
router.delete('/:id', authenticate, requireRole(['admin']), LeadController.delete);

export default router;
