import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.js';
import { UserRole } from '@habique/shared';

export const requireRole = (roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required.',
        code: 'AUTH_REQUIRED',
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `Forbidden: You do not have sufficient permissions (${req.user.role} is not permitted for this action).`,
        code: 'AUTH_FORBIDDEN',
      });
      return;
    }

    next();
  };
};
