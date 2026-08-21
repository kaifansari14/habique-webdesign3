import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ENV } from '../config/env.js';
import { AuthRequest } from '../middleware/auth.js';

const generateToken = (userId: string, role: string): string => {
  return jwt.sign({ id: userId, role }, ENV.JWT_SECRET, {
    expiresIn: '7d',
  });
};

const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ id: userId }, ENV.JWT_REFRESH_SECRET, {
    expiresIn: '30d',
  });
};

export class AuthController {
  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;

      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (!user) {
        res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
          code: 'AUTH_INVALID_CREDENTIALS',
        });
        return;
      }

      if (!user.isActive) {
        res.status(403).json({
          success: false,
          message: 'This account has been deactivated.',
          code: 'ACCOUNT_DEACTIVATED',
        });
        return;
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
          code: 'AUTH_INVALID_CREDENTIALS',
        });
        return;
      }

      user.lastLogin = new Date().toISOString();
      await user.save({ validateBeforeSave: false });

      const token = generateToken(user._id.toString(), user.role);
      const refreshToken = generateRefreshToken(user._id.toString());

      res.status(200).json({
        success: true,
        message: 'Authenticated successfully.',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            lastLogin: user.lastLogin,
          },
          token,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async register(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email, password, role } = req.body;

      const existingCount = await User.countDocuments();
      // Only existing admins can create other users, unless it is the very first user (setup)
      if (existingCount > 0 && (!req.user || req.user.role !== 'admin')) {
        res.status(403).json({
          success: false,
          message: 'Only administrators can create new accounts.',
          code: 'FORBIDDEN_ACTION',
        });
        return;
      }

      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
          code: 'USER_ALREADY_EXISTS',
        });
        return;
      }

      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        role: existingCount === 0 ? 'admin' : role || 'editor',
      });

      const token = generateToken(user._id.toString(), user.role);

      res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
          },
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async me(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const user = await User.findById(req.user.id);
      if (!user) {
        res.status(404).json({ success: false, message: 'User not found' });
        return;
      }

      res.status(200).json({
        success: true,
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            lastLogin: user.lastLogin,
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  public static async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        res.status(400).json({ success: false, message: 'Refresh token is required' });
        return;
      }

      const decoded = jwt.verify(refreshToken, ENV.JWT_REFRESH_SECRET) as { id: string };
      const user = await User.findById(decoded.id);

      if (!user || !user.isActive) {
        res.status(401).json({ success: false, message: 'User invalid' });
        return;
      }

      const token = generateToken(user._id.toString(), user.role);
      const newRefreshToken = generateRefreshToken(user._id.toString());

      res.status(200).json({
        success: true,
        data: { token, refreshToken: newRefreshToken },
      });
    } catch (error) {
      res.status(401).json({ success: false, message: 'Invalid refresh token' });
    }
  }

  public static async logout(_req: Request, res: Response): Promise<void> {
    res.status(200).json({ success: true, message: 'Logged out successfully.' });
  }
}
