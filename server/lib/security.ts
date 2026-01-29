// Enhanced server-side security utilities for GT Pay Now

import crypto from 'crypto';
import bcrypt from 'bcrypt';

// Rate limiting for server-side API protection
export class RateLimiter {
  private attempts: Map<string, number[]> = new Map();
  
  constructor(
    public maxAttempts: number = 10,
    public windowMs: number = 60000 // 1 minute
  ) {}

  canMakeRequest(key: string): boolean {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];
    
    // Remove old attempts outside the window
    const validAttempts = attempts.filter(time => now - time < this.windowMs);
    
    if (validAttempts.length >= this.maxAttempts) {
      return false;
    }
    
    validAttempts.push(now);
    this.attempts.set(key, validAttempts);
    return true;
  }

  reset(key: string): void {
    this.attempts.delete(key);
  }

  getAttempts(key: string): number {
    const now = Date.now();
    const attempts = this.attempts.get(key) || [];
    return attempts.filter(time => now - time < this.windowMs).length;
  }
}

// Advanced XSS Protection with HTML entity encoding
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .replace(/\\/g, '&#x5C;')
    .replace(/`/g, '&#96;')
    .replace(/=/g, '&#61;');
}

// CSRF Token Management with cryptographic security
export function generateCSRFToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Secure password hashing
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

// Password verification
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

// JWT token generation (placeholder for future implementation)
export function generateJWT(payload: any, expiresIn: string = '24h'): string {
  // For now, return a simple token
  // In production, use jsonwebtoken library
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64');
  const data = Buffer.from(JSON.stringify({ ...payload, exp: Date.now() + 24 * 60 * 60 * 1000 })).toString('base64');
  return `${header}.${data}.mock-signature`;
}

// Input validation helpers
export const validators = {
  email: (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email) && email.length <= 254;
  },
  
  password: (password: string): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters');
    }
    if (password.length > 128) {
      errors.push('Password must be less than 128 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push('Password must contain at least one special character');
    }
    if (/(.)\1{2,}/.test(password)) {
      errors.push('Password cannot contain more than 2 consecutive identical characters');
    }
    
    return { valid: errors.length === 0, errors };
  },
  
  amount: (amount: string): boolean => {
    const num = parseFloat(amount);
    return !isNaN(num) && num > 0 && num <= 10000000 && /^\d+(\.\d{1,2})?$/.test(amount);
  },
  
  phoneNumber: (phone: string): boolean => {
    const re = /^\+?[\d\s\-\(\)]{10,15}$/;
    return re.test(phone);
  },
  
  url: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
};

// SQL injection prevention
export function escapeSQLString(str: string): string {
  return str.replace(/'/g, "''").replace(/\\/g, '\\\\');
}

// Session security
export class SessionManager {
  private timeoutId: NodeJS.Timeout | null = null;
  
  constructor(
    private timeoutMs: number = 30 * 60 * 1000, // 30 minutes
    private onTimeout: () => void
  ) {}
  
  start() {
    this.reset();
    
    // Listen for user activity (server-side session management)
    this.reset();
  }
  
  reset() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    
    this.timeoutId = setTimeout(() => {
      this.onTimeout();
    }, this.timeoutMs);
  }
  
  stop() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}

// Audit logging for security events
export interface SecurityAuditLog {
  timestamp: Date;
  userId?: number;
  action: string;
  ip: string;
  userAgent?: string;
  success: boolean;
  details?: any;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export class SecurityAuditor {
  private logs: SecurityAuditLog[] = [];
  
  log(event: Omit<SecurityAuditLog, 'timestamp'>): void {
    const logEntry: SecurityAuditLog = {
      timestamp: new Date(),
      ...event
    };
    
    this.logs.push(logEntry);
    
    // In production, send to external logging service
    if (event.severity === 'critical' || event.severity === 'high') {
      console.error('SECURITY_ALERT:', JSON.stringify(logEntry));
    }
    
    // Keep only last 1000 logs in memory
    if (this.logs.length > 1000) {
      this.logs = this.logs.slice(-1000);
    }
  }
  
  getLogs(severity?: SecurityAuditLog['severity']): SecurityAuditLog[] {
    if (severity) {
      return this.logs.filter(log => log.severity === severity);
    }
    return [...this.logs];
  }
  
  getRecentFailedLogins(minutes: number = 60): SecurityAuditLog[] {
    const cutoff = new Date(Date.now() - minutes * 60 * 1000);
    return this.logs.filter(log => 
      log.action === 'login_attempt' && 
      !log.success && 
      log.timestamp > cutoff
    );
  }
}

export const securityAuditor = new SecurityAuditor();

// Content filtering for user-generated content
export function filterProfanity(text: string): string {
  // Basic profanity filter - in production, use a comprehensive service
  const profanityList = ['spam', 'scam', 'hack', 'cheat'];
  let filtered = text;
  
  profanityList.forEach(word => {
    const regex = new RegExp(word, 'gi');
    filtered = filtered.replace(regex, '*'.repeat(word.length));
  });
  
  return filtered;
}

// IP address validation and geolocation checking
export function isValidIP(ip: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Regex = /^[0-9a-fA-F:]+$/;
  
  return ipv4Regex.test(ip) || ipv6Regex.test(ip);
}

// File upload security validation
export interface FileValidationOptions {
  maxSize: number;
  allowedTypes: string[];
  allowedExtensions: string[];
}

export function validateFile(file: any, options: FileValidationOptions): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (file.size > options.maxSize) {
    errors.push(`File size exceeds limit of ${options.maxSize} bytes`);
  }
  
  if (!options.allowedTypes.includes(file.mimetype)) {
    errors.push(`File type ${file.mimetype} is not allowed`);
  }
  
  const extension = file.originalname.split('.').pop()?.toLowerCase();
  if (!extension || !options.allowedExtensions.includes(extension)) {
    errors.push(`File extension .${extension} is not allowed`);
  }
  
  return { valid: errors.length === 0, errors };
}