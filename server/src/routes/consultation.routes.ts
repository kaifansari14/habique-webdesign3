import { Router } from 'express';
import { ConsultationController } from '../controllers/consultation.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';
import { validateRequest } from '../middleware/validate.js';
import { consultationSchema } from '../validators/index.js';

const router = Router();

router.post('/', validateRequest(consultationSchema), ConsultationController.requestConsultation);
router.get('/', authenticate, requireRole(['admin', 'manager']), ConsultationController.getAll);
router.patch('/:id', authenticate, requireRole(['admin', 'manager']), ConsultationController.updateStatus);

export default router;
