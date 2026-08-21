import { Router } from 'express';
import authRoutes from './auth.routes.js';
import projectRoutes from './project.routes.js';
import serviceRoutes from './service.routes.js';
import leadRoutes from './lead.routes.js';
import testimonialRoutes from './testimonial.routes.js';
import faqRoutes from './faq.routes.js';
import settingsRoutes from './settings.routes.js';
import aiRoutes from './ai.routes.js';
import consultationRoutes from './consultation.routes.js';
import uploadRoutes from './upload.routes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/services', serviceRoutes);
router.use('/leads', leadRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/faqs', faqRoutes);
router.use('/settings', settingsRoutes);
router.use('/ai', aiRoutes);
router.use('/consultations', consultationRoutes);
router.use('/uploads', uploadRoutes);

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Habique Architecture API',
  });
});

export default router;
