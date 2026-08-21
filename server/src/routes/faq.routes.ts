import { Router } from 'express';
import { FAQController } from '../controllers/faq.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { faqSchema } from '../validators/index.js';

const router = Router();

router.get('/', FAQController.getAll);

// Admin routes
router.post('/', authenticate, requireRole(['admin', 'editor']), validateRequest(faqSchema), FAQController.create);
router.patch('/:id', authenticate, requireRole(['admin', 'editor']), FAQController.update);
router.delete('/:id', authenticate, requireRole(['admin']), FAQController.delete);

export default router;
