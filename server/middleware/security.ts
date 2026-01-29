import { Request, Response, NextFunction } from "express";
import { RateLimiter, sanitizeInput, generateCSRFToken } from "../lib/security";
import { z } from "zod";

// Enhanced rate limiting for different endpoints
const loginLimiter = new RateLimiter(5, 15 * 60 * 1000); // 5 attempts per 15 minutes
const apiLimiter = new RateLimiter(100, 60 * 1000); // 100 requests per minute
const paymentLimiter = new RateLimiter(10, 60 * 1000); // 10 payment attempts per minute

// Security headers middleware
export function securityHeaders(req: Request, res: Response, next: NextFunction) {
  // HTTPS enforcement
  if (req.header('x-forwarded-proto') !== 'https' && process.env.NODE_ENV === 'production') {
    return res.redirect(`https://${req.header('host')}${req.url}`);
  }

  // Set comprehensive security headers
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  
  // Content Security Policy - strict for production, relaxed for development
  const isDev = process.env.NODE_ENV === 'development';
  const csp = [
    "default-src 'self'",
    isDev 
      ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://js.stripe.com" 
      : "script-src 'self' https://js.stripe.com 'nonce-{NONCE}'",
    isDev
      ? "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com"
      : "style-src 'self' https://fonts.googleapis.com 'nonce-{NONCE}'",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://api.stripe.com https://*.neon.tech",
    "frame-src https://js.stripe.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join('; ');
  
  res.setHeader('Content-Security-Policy', csp);
  next();
}

// CSRF protection middleware with proper token generation
export function csrfProtection(req: Request, res: Response, next: NextFunction) {
  // Generate CSRF token for safe methods
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    if (req.session && !req.session.csrfToken) {
      req.session.csrfToken = generateCSRFToken();
    }
    // Send token in response header for client-side access
    if (req.session?.csrfToken) {
      res.setHeader('X-CSRF-Token', req.session.csrfToken);
    }
    return next();
  }
  
  // Validate CSRF token for unsafe methods
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    const token = req.headers['x-csrf-token'] as string;
    const sessionToken = req.session?.csrfToken;
    
    if (!token || !sessionToken || token !== sessionToken) {
      return res.status(403).json({ 
        message: 'Invalid CSRF token',
        code: 'CSRF_TOKEN_INVALID'
      });
    }
  }
  next();
}

// Rate limiting middleware factory
export function createRateLimiter(type: 'login' | 'api' | 'payment') {
  return (req: Request, res: Response, next: NextFunction) => {
    const clientId = req.ip || req.connection.remoteAddress || 'unknown';
    let limiter: RateLimiter;
    
    switch (type) {
      case 'login':
        limiter = loginLimiter;
        break;
      case 'payment':
        limiter = paymentLimiter;
        break;
      default:
        limiter = apiLimiter;
    }
    
    if (!limiter.canMakeRequest(clientId)) {
      return res.status(429).json({
        message: 'Too many requests. Please try again later.',
        code: 'RATE_LIMIT_EXCEEDED',
        retryAfter: Math.ceil(limiter.windowMs / 1000)
      });
    }
    
    next();
  };
}

// Input validation and sanitization middleware
export function validateAndSanitizeInput(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // Sanitize input strings recursively
      const sanitizeObject = (obj: any): any => {
        if (typeof obj === 'string') {
          return sanitizeInput(obj);
        }
        if (Array.isArray(obj)) {
          return obj.map(sanitizeObject);
        }
        if (obj && typeof obj === 'object') {
          const sanitized: any = {};
          for (const [key, value] of Object.entries(obj)) {
            sanitized[key] = sanitizeObject(value);
          }
          return sanitized;
        }
        return obj;
      };

      // Sanitize and validate request body
      const sanitizedBody = sanitizeObject(req.body);
      const validatedData = schema.parse(sanitizedBody);
      
      req.body = validatedData;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: 'Validation failed',
          code: 'VALIDATION_ERROR',
          errors: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
      
      return res.status(400).json({
        message: 'Invalid input data',
        code: 'INVALID_INPUT'
      });
    }
  };
}

// Authentication middleware
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const sessionUser = req.session?.user;
  
  if (!token && !sessionUser) {
    return res.status(401).json({
      message: 'Authentication required',
      code: 'AUTH_REQUIRED'
    });
  }
  
  // In a real app, verify JWT token here
  // For now, using session-based auth
  if (sessionUser) {
    req.user = sessionUser;
    next();
  } else {
    return res.status(401).json({
      message: 'Invalid authentication token',
      code: 'AUTH_INVALID'
    });
  }
}

// Authorization middleware factory
export function requireRole(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    
    if (!userRole || !roles.includes(userRole)) {
      return res.status(403).json({
        message: 'Insufficient permissions',
        code: 'INSUFFICIENT_PERMISSIONS',
        required: roles
      });
    }
    
    next();
  };
}

// SQL injection prevention for query parameters
export function sanitizeQueryParams(req: Request, res: Response, next: NextFunction) {
  const sqlInjectionPattern = /(\b(ALTER|CREATE|DELETE|DROP|EXEC(UTE)?|INSERT|SELECT|TRUNCATE|UPDATE|UNION)\b)|(['"`;])|(-{2})|(\*\/)|(\b(OR|AND)\b.*[=<>])|(\b(true|false)\b.*[=<>])/i;
  
  for (const [key, value] of Object.entries(req.query)) {
    if (typeof value === 'string' && sqlInjectionPattern.test(value)) {
      return res.status(400).json({
        message: 'Invalid query parameter detected',
        code: 'INVALID_QUERY_PARAM',
        parameter: key
      });
    }
  }
  
  next();
}

// Request logging middleware for security audit
export function securityLogger(req: Request, res: Response, next: NextFunction) {
  const startTime = Date.now();
  
  // Log on response finish instead of overriding res.end
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const logData = {
      timestamp: new Date().toISOString(),
      method: req.method,
      url: req.url,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      userId: req.user?.id,
      statusCode: res.statusCode,
      duration,
      sensitive: req.url.includes('/api/auth') || req.url.includes('/api/payment')
    };
    
    // Log security-relevant events
    if (res.statusCode >= 400 || logData.sensitive) {
      console.log('SECURITY_LOG:', JSON.stringify(logData));
    }
  });
  
  next();
}

// File upload security
export function secureFileUpload(req: Request, res: Response, next: NextFunction) {
  if (req.files || req.body.file) {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'text/plain'];
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    // Validate file types and sizes
    // This is a placeholder - implement actual file validation
    console.log('File upload validation needed');
  }
  
  next();
}

// Session security
export function secureSession(req: Request, res: Response, next: NextFunction) {
  // Generate CSRF token for session
  if (req.session && !req.session.csrfToken) {
    req.session.csrfToken = generateCSRFToken();
  }
  
  // Session timeout check
  if (req.session?.lastActivity) {
    const inactiveTime = Date.now() - req.session.lastActivity;
    const maxInactiveTime = 30 * 60 * 1000; // 30 minutes
    
    if (inactiveTime > maxInactiveTime) {
      req.session.destroy(() => {
        return res.status(401).json({
          message: 'Session expired due to inactivity',
          code: 'SESSION_EXPIRED'
        });
      });
      return;
    }
  }
  
  if (req.session) {
    req.session.lastActivity = Date.now();
  }
  
  next();
}