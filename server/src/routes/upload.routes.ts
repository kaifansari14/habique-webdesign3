import { Router } from 'express';
import { UploadController } from '../controllers/upload.controller.js';
import { upload } from '../middleware/upload.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Allow authenticated users (or public form attachments) to upload images
router.post('/image', upload.single('image'), UploadController.uploadImage);

export default router;
