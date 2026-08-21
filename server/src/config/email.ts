import nodemailer from 'nodemailer';
import { ENV } from './env.js';

let transporter: nodemailer.Transporter | null = null;

export const getEmailTransporter = (): nodemailer.Transporter => {
  if (!transporter) {
    if (ENV.SMTP_HOST && ENV.SMTP_USER && ENV.SMTP_PASSWORD) {
      transporter = nodemailer.createTransport({
        host: ENV.SMTP_HOST,
        port: ENV.SMTP_PORT,
        secure: ENV.SMTP_PORT === 465,
        auth: {
          user: ENV.SMTP_USER,
          pass: ENV.SMTP_PASSWORD,
        },
      });
      console.log('📧 SMTP Email transporter initialized.');
    } else {
      // Mock transporter for development / fallback
      transporter = nodemailer.createTransport({
        streamTransport: true,
        newline: 'unix',
        buffer: true,
      });
      console.log('📬 SMTP credentials not configured. Development simulated email transporter active.');
    }
  }
  return transporter;
};
