import 'express-session';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: number;
        email: string;
        role: string;
        organizationId: number;
      };
      files?: any;
    }
  }
}

declare module 'express-session' {
  interface SessionData {
    user?: {
      id: number;
      email: string;
      role: string;
      organizationId: number;
    };
    csrfToken?: string;
    lastActivity?: number;
  }
}