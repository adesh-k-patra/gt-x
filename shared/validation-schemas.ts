import { z } from "zod";

// Enhanced validation schemas with comprehensive security checks

// Password validation with advanced security requirements
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be less than 128 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/, "Password must contain at least one special character")
  .refine((password) => !/(.)\1{2,}/.test(password), {
    message: "Password cannot contain more than 2 consecutive identical characters"
  })
  .refine((password) => {
    const common = ['password', '123456', 'qwerty', 'admin', 'letmein'];
    return !common.some(c => password.toLowerCase().includes(c));
  }, {
    message: "Password cannot contain common words or patterns"
  });

// Email validation with enhanced security
export const emailSchema = z
  .string()
  .email("Please enter a valid email address")
  .min(5, "Email must be at least 5 characters")
  .max(254, "Email must be less than 254 characters")
  .refine((email) => {
    // Check for disposable email domains
    const disposableDomains = ['tempmail.org', '10minutemail.com', 'guerrillamail.com'];
    const domain = email.split('@')[1];
    return !disposableDomains.includes(domain);
  }, {
    message: "Disposable email addresses are not allowed"
  })
  .refine((email) => {
    // Additional security checks
    return !/[<>\"'%;()&+]/.test(email);
  }, {
    message: "Email contains invalid characters"
  });

// Enhanced login form validation
export const loginFormSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
  csrfToken: z.string().optional()
});

// Enhanced signup form validation with organization details
export const signupFormSchema = z.object({
  // Organization details
  organizationName: z
    .string()
    .min(2, "Organization name must be at least 2 characters")
    .max(100, "Organization name must be less than 100 characters")
    .regex(/^[a-zA-Z0-9\s\-_&.]+$/, "Organization name contains invalid characters"),
  
  // Personal details
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must be less than 100 characters")
    .regex(/^[a-zA-Z\s\-'\.]+$/, "Name can only contain letters, spaces, hyphens, apostrophes, and periods"),
  
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  
  // Funding method
  fundingMethod: z.enum(['self-funded', 'investors', 'sponsors', 'other'], {
    errorMap: () => ({ message: "Please select a valid funding method" })
  }),
  
  // Terms and conditions
  acceptTerms: z.boolean().refine(val => val === true, {
    message: "You must accept the terms and conditions"
  }),
  
  // Anti-bot verification
  honeypot: z.string().max(0, "Please try again"),
  
  csrfToken: z.string().optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

// Payment form validation with enhanced security
export const paymentFormSchema = z.object({
  cardNumber: z
    .string()
    .regex(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/, "Please enter a valid card number")
    .refine((cardNumber) => {
      // Luhn algorithm validation
      const digits = cardNumber.replace(/\s/g, '');
      let sum = 0;
      let isEven = false;
      
      for (let i = digits.length - 1; i >= 0; i--) {
        let digit = parseInt(digits[i]);
        
        if (isEven) {
          digit *= 2;
          if (digit > 9) {
            digit -= 9;
          }
        }
        
        sum += digit;
        isEven = !isEven;
      }
      
      return sum % 10 === 0;
    }, {
      message: "Please enter a valid card number"
    }),
  
  expiryMonth: z
    .string()
    .regex(/^(0[1-9]|1[0-2])$/, "Please enter a valid month (01-12)"),
  
  expiryYear: z
    .string()
    .regex(/^\d{4}$/, "Please enter a valid year")
    .refine((year) => {
      const currentYear = new Date().getFullYear();
      const inputYear = parseInt(year);
      return inputYear >= currentYear && inputYear <= currentYear + 20;
    }, {
      message: "Please enter a valid expiry year"
    }),
  
  cvv: z
    .string()
    .regex(/^\d{3,4}$/, "CVV must be 3 or 4 digits"),
  
  cardholderName: z
    .string()
    .min(2, "Cardholder name is required")
    .max(100, "Cardholder name is too long")
    .regex(/^[a-zA-Z\s\-'\.]+$/, "Cardholder name contains invalid characters"),
  
  billingAddress: z.object({
    street: z.string().min(5, "Street address is required"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    zipCode: z.string().regex(/^\d{5}(-\d{4})?$/, "Please enter a valid ZIP code"),
    country: z.string().min(2, "Country is required")
  }),
  
  saveCard: z.boolean().optional(),
  csrfToken: z.string().optional()
});

// Invoice creation validation
export const invoiceFormSchema = z.object({
  title: z
    .string()
    .min(3, "Invoice title must be at least 3 characters")
    .max(200, "Invoice title is too long"),
  
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description is too long"),
  
  amount: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Please enter a valid amount")
    .refine((amount) => {
      const num = parseFloat(amount);
      return num > 0 && num <= 1000000;
    }, {
      message: "Amount must be between $0.01 and $1,000,000"
    }),
  
  dueDate: z
    .string()
    .refine((date) => {
      const inputDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return inputDate >= today;
    }, {
      message: "Due date cannot be in the past"
    }),
  
  category: z.enum(['salary', 'bonus', 'expenses', 'reimbursement', 'other'], {
    errorMap: () => ({ message: "Please select a valid category" })
  }),
  
  attachments: z.array(z.object({
    name: z.string(),
    size: z.number().max(10 * 1024 * 1024, "File size cannot exceed 10MB"),
    type: z.string().refine((type) => {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'text/plain'];
      return allowedTypes.includes(type);
    }, {
      message: "Only PDF, JPEG, PNG, and TXT files are allowed"
    })
  })).optional(),
  
  csrfToken: z.string().optional()
});

// Contract creation validation
export const contractFormSchema = z.object({
  title: z
    .string()
    .min(5, "Contract title must be at least 5 characters")
    .max(200, "Contract title is too long"),
  
  type: z.enum(['player_transfer', 'employment', 'sponsorship', 'coaching', 'content_creator', 'consultant', 'freelancer'], {
    errorMap: () => ({ message: "Please select a valid contract type" })
  }),
  
  tier: z.enum(['normal', 'pro'], {
    errorMap: () => ({ message: "Please select a valid tier" })
  }),
  
  memberId: z.number().min(1, "Please select a member"),
  
  startDate: z
    .string()
    .refine((date) => {
      const inputDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return inputDate >= today;
    }, {
      message: "Start date cannot be in the past"
    }),
  
  endDate: z.string().optional(),
  
  baseSalary: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Please enter a valid salary amount")
    .refine((amount) => {
      const num = parseFloat(amount);
      return num >= 0 && num <= 10000000;
    }, {
      message: "Salary must be between $0 and $10,000,000"
    })
    .optional(),
  
  paymentFrequency: z.enum(['monthly', 'weekly', 'per_event', 'per_deliverable'], {
    errorMap: () => ({ message: "Please select a valid payment frequency" })
  }).optional(),
  
  expectations: z.string().max(2000, "Expectations section is too long").optional(),
  obligations: z.string().max(2000, "Obligations section is too long").optional(),
  specialConditions: z.string().max(2000, "Special conditions section is too long").optional(),
  
  csrfToken: z.string().optional()
}).refine((data) => {
  if (data.endDate) {
    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);
    return endDate > startDate;
  }
  return true;
}, {
  message: "End date must be after start date",
  path: ["endDate"]
});

// Goal creation validation
export const goalFormSchema = z.object({
  title: z
    .string()
    .min(5, "Goal title must be at least 5 characters")
    .max(200, "Goal title is too long"),
  
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description is too long")
    .optional(),
  
  goalType: z.enum(['contract-linked', 'custom', 'sponsorship', 'partnership', 'esports-offer'], {
    errorMap: () => ({ message: "Please select a valid goal type" })
  }),
  
  goalPeriod: z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'anytime'], {
    errorMap: () => ({ message: "Please select a valid goal period" })
  }),
  
  assignedTo: z.array(z.string()).min(1, "Please assign the goal to at least one person"),
  
  startDate: z
    .string()
    .refine((date) => {
      const inputDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return inputDate >= today;
    }, {
      message: "Start date cannot be in the past"
    }),
  
  endDate: z.string().optional(),
  
  baseCompensation: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "Please enter a valid compensation amount")
    .refine((amount) => {
      const num = parseFloat(amount);
      return num >= 0 && num <= 1000000;
    }, {
      message: "Compensation must be between $0 and $1,000,000"
    })
    .optional(),
  
  performanceMetrics: z.array(z.object({
    name: z.string().min(1, "Metric name is required"),
    type: z.enum(['numerical', 'percentage', 'boolean', 'count', 'custom']),
    targetValue: z.number().min(0, "Target value must be positive"),
    unit: z.string(),
    proofRequired: z.boolean(),
    proofType: z.enum(['file', 'link', 'gamers-tag', 'manual'])
  })).optional(),
  
  csrfToken: z.string().optional()
}).refine((data) => {
  if (data.endDate && data.goalPeriod !== 'anytime') {
    const startDate = new Date(data.startDate);
    const endDate = new Date(data.endDate);
    return endDate > startDate;
  }
  return true;
}, {
  message: "End date must be after start date",
  path: ["endDate"]
});

// Contact form validation
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .regex(/^[a-zA-Z\s\-'\.]+$/, "Name contains invalid characters"),
  
  email: emailSchema,
  
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters")
    .max(200, "Subject is too long"),
  
  message: z
    .string()
    .min(20, "Message must be at least 20 characters")
    .max(2000, "Message is too long"),
  
  category: z.enum(['support', 'sales', 'billing', 'technical', 'other'], {
    errorMap: () => ({ message: "Please select a valid category" })
  }),
  
  priority: z.enum(['low', 'medium', 'high'], {
    errorMap: () => ({ message: "Please select a valid priority" })
  }),
  
  honeypot: z.string().max(0, "Please try again"),
  csrfToken: z.string().optional()
});

// File upload validation
export const fileUploadSchema = z.object({
  files: z.array(z.object({
    name: z.string().min(1, "File name is required"),
    size: z.number()
      .max(50 * 1024 * 1024, "File size cannot exceed 50MB")
      .min(1, "File cannot be empty"),
    type: z.string().refine((type) => {
      const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/png',
        'image/gif',
        'text/plain',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      return allowedTypes.includes(type);
    }, {
      message: "File type not allowed"
    }),
    lastModified: z.number()
  })).min(1, "At least one file is required").max(10, "Maximum 10 files allowed"),
  
  description: z.string().max(500, "Description is too long").optional(),
  csrfToken: z.string().optional()
});

// Profile update validation
export const profileUpdateSchema = z.object({
  realName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .regex(/^[a-zA-Z\s\-'\.]+$/, "Name contains invalid characters"),
  
  email: emailSchema,
  
  gamerName: z
    .string()
    .min(3, "Gamer name must be at least 3 characters")
    .max(50, "Gamer name is too long")
    .regex(/^[a-zA-Z0-9_\-]+$/, "Gamer name can only contain letters, numbers, underscores, and hyphens")
    .optional(),
  
  bio: z.string().max(500, "Bio is too long").optional(),
  
  skills: z.array(z.string()).max(20, "Maximum 20 skills allowed").optional(),
  
  socialLinks: z.object({
    twitter: z.string().url("Invalid Twitter URL").optional().or(z.literal("")),
    twitch: z.string().url("Invalid Twitch URL").optional().or(z.literal("")),
    youtube: z.string().url("Invalid YouTube URL").optional().or(z.literal("")),
    instagram: z.string().url("Invalid Instagram URL").optional().or(z.literal(""))
  }).optional(),
  
  profileTitle: z.string().max(100, "Profile title is too long").optional(),
  
  currentPassword: z.string().min(1, "Current password is required").optional(),
  newPassword: passwordSchema.optional(),
  confirmNewPassword: z.string().optional(),
  
  csrfToken: z.string().optional()
}).refine((data) => {
  if (data.newPassword) {
    return data.currentPassword && data.confirmNewPassword;
  }
  return true;
}, {
  message: "Current password and password confirmation are required when changing password",
  path: ["currentPassword"]
}).refine((data) => {
  if (data.newPassword && data.confirmNewPassword) {
    return data.newPassword === data.confirmNewPassword;
  }
  return true;
}, {
  message: "New passwords don't match",
  path: ["confirmNewPassword"]
});

// Export all schemas for use in forms
export {
  loginFormSchema,
  signupFormSchema,
  paymentFormSchema,
  invoiceFormSchema,
  contractFormSchema,
  goalFormSchema,
  contactFormSchema,
  fileUploadSchema,
  profileUpdateSchema
};

// Type definitions for form data
export type LoginFormData = z.infer<typeof loginFormSchema>;
export type SignupFormData = z.infer<typeof signupFormSchema>;
export type PaymentFormData = z.infer<typeof paymentFormSchema>;
export type InvoiceFormData = z.infer<typeof invoiceFormSchema>;
export type ContractFormData = z.infer<typeof contractFormSchema>;
export type GoalFormData = z.infer<typeof goalFormSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
export type FileUploadData = z.infer<typeof fileUploadSchema>;
export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;