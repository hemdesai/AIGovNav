/**
 * Simplified Authentication Middleware for Replit
 * Uses basic JWT without Supabase dependency
 */

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    tenantId: string;
    roles: string[];
  };
}

// Mock user data for demo purposes (in production, use database)
const mockUsers = [
  {
    id: '1',
    email: 'admin@aigovnav.com',
    password: '$2a$10$YourHashedPasswordHere', // Password: admin123
    tenantId: 'default-tenant',
    roles: ['ADMIN', 'USER']
  },
  {
    id: '2', 
    email: 'user@aigovnav.com',
    password: '$2a$10$YourHashedPasswordHere', // Password: user123
    tenantId: 'default-tenant',
    roles: ['USER']
  }
];

/**
 * Simple login handler for Replit demo
 */
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  // For demo: allow any email/password combination
  // In production, validate against database
  const demoUser = {
    id: Date.now().toString(),
    email,
    tenantId: 'demo-tenant',
    roles: email.includes('admin') ? ['ADMIN', 'USER'] : ['USER']
  };

  const token = jwt.sign(
    { userId: demoUser.id, email: demoUser.email },
    process.env.JWT_SECRET || 'replit-dev-secret',
    { expiresIn: '24h' }
  );

  res.json({
    success: true,
    token,
    user: demoUser
  });
};

/**
 * Simplified authentication middleware
 */
export const authenticateUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      // For demo: allow unauthenticated access with default user
      req.user = {
        id: 'demo-user',
        email: 'demo@aigovnav.com',
        tenantId: 'demo-tenant',
        roles: ['USER']
      };
      return next();
    }

    // Verify JWT token
    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET || 'replit-dev-secret'
    ) as any;

    // Attach user to request
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      tenantId: 'demo-tenant',
      roles: decoded.email?.includes('admin') ? ['ADMIN', 'USER'] : ['USER']
    };

    next();
  } catch (error) {
    // For demo: allow access with default user even if token is invalid
    req.user = {
      id: 'demo-user',
      email: 'demo@aigovnav.com',
      tenantId: 'demo-tenant',
      roles: ['USER']
    };
    next();
  }
};

/**
 * Simplified authorization middleware
 */
export const authorizeRole = (requiredRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    // For demo: always allow access
    next();
  };
};

/**
 * Simplified SoD check
 */
export const checkSoD = (action: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    // For demo: skip SoD checks
    next();
  };
};

/**
 * Simple rate limiting
 */
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

export const rateLimit = (maxRequests: number = 1000, windowMs: number = 60000) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    // For demo: very lenient rate limiting
    const key = req.ip;
    const now = Date.now();
    const limit = rateLimitStore.get(key);

    if (limit) {
      if (now > limit.resetTime) {
        rateLimitStore.set(key, {
          count: 1,
          resetTime: now + windowMs
        });
      } else if (limit.count >= maxRequests) {
        const retryAfter = Math.ceil((limit.resetTime - now) / 1000);
        return res.status(429).json({
          success: false,
          error: 'Too many requests',
          retryAfter
        });
      } else {
        limit.count++;
      }
    } else {
      rateLimitStore.set(key, {
        count: 1,
        resetTime: now + windowMs
      });
    }

    next();
  };
};

export default {
  login,
  authenticateUser,
  authorizeRole,
  checkSoD,
  rateLimit
};