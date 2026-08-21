import express, { Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import apiRoutes from './routes/index.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/rateLimiter.js';
import { ENV } from './config/env.js';

export const createApp = (): Express => {
  const app = express();

  // 1. Security Headers via Helmet
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false, // Allow client CDN assets & image loading
    })
  );

  // 2. Cross-Origin Resource Sharing
  const allowedOrigins = [
    ENV.CLIENT_URL,
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
  ];

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (like mobile apps, curl, postman)
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(null, true); // Permissive in development
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    })
  );

  // 3. Request Logging
  if (ENV.NODE_ENV === 'development') {
    app.use(morgan('dev'));
  } else {
    app.use(morgan('combined'));
  }

  // 4. Request Parsing
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // 5. Static file serving for uploads
  const uploadsDir = path.resolve(process.cwd(), 'public/uploads');
  app.use('/uploads', express.static(uploadsDir));

  // 6. API Rate Limiting & Mount API Routes
  app.use('/api', apiLimiter, apiRoutes);

  // 7. 404 Route Handler
  app.use('*', (_req, res) => {
    res.status(404).json({
      success: false,
      message: 'The requested API endpoint does not exist on Habique Server.',
      code: 'RESOURCE_NOT_FOUND',
    });
  });

  // 8. Centralized Error Handler
  app.use(errorHandler);

  return app;
};
