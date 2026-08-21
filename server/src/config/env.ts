import dotenv from 'dotenv';
import path from 'path';

// Load .env from monorepo root or server directory
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });
dotenv.config();

export const ENV = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:5173',

  // Database
  MONGO_URI: process.env.MONGO_URI || '',

  // Auth
  JWT_SECRET: process.env.JWT_SECRET || 'habique_dev_jwt_secret_key_2026_luxury_architecture',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'habique_dev_refresh_jwt_secret_2026',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  // Email
  SMTP_HOST: process.env.SMTP_HOST || '',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587', 10),
  SMTP_USER: process.env.SMTP_USER || '',
  SMTP_PASSWORD: process.env.SMTP_PASSWORD || '',
  SMTP_FROM: process.env.SMTP_FROM || 'Habique Studio <studio@habique.com>',
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || 'admin@habique.com',

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',

  // AI Provider
  AI_PROVIDER: (process.env.AI_PROVIDER || 'mock').toLowerCase(),
  AI_API_KEY: process.env.AI_API_KEY || '',

  // Business Defaults
  WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER || '+1234567890',
};
