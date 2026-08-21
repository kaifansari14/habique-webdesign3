import { Router } from 'express';
import { SettingsController } from '../controllers/settings.controller.js';
import { authenticate } from '../middleware/auth.js';
import { requireRole } from '../middleware/requireRole.js';

const router = Router();

router.get('/', SettingsController.getSettings);
router.patch('/', authenticate, requireRole(['admin']), SettingsController.updateSettings);

export default router;
