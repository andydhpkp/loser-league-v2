import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (!req.session.loggedIn) {
    res.status(401).json({ message: 'You must be logged in to access this resource' });
    return;
  }
  next();
};

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const adminPassword = req.body.adminPassword || req.headers['x-admin-password'];

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    res.status(403).json({ message: 'Admin access required' });
    return;
  }
  next();
};
