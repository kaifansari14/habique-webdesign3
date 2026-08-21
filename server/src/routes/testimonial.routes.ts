import { Router } from 'express';
import { TestimonialController } from '../controllers/testimonial.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { testimonialSchema } from '../validators/index.js';

const router = Router();

router.get('/', TestimonialController.getAll);

// Admin routes
router.post('/', authenticate, requireRole(['admin', 'manager']), validateRequest(testimonialSchema), TestimonialController.create);
router.patch('/:id', authenticate, requireRole(['admin', 'manager']), TestimonialController.update);
router.delete('/:id', authenticate, requireRole(['admin']), TestimonialController.delete);

export default router;
