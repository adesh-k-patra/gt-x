import { pgTable, text, serial, integer, boolean, decimal, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Organizations table
export const organizations = pgTable("organizations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logo: text("logo"),
  currency: text("currency").notNull().default("USD"),
  timezone: text("timezone").notNull().default("UTC"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Users table with GT ID integration
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("member"), // 'admin', 'member'
  organizationId: integer("organization_id").notNull(),
  
  // Gamers Tag App integration
  gtId: text("gt_id").unique(),
  gamerName: text("gamer_name"),
  realName: text("real_name").notNull(),
  profileImage: text("profile_image"),
  bannerImage: text("banner_image"),
  bio: text("bio"),
  skills: text("skills").array(),
  socialLinks: text("social_links"), // JSON string
  profileTitle: text("profile_title"),
  activeDays: integer("active_days").default(0),
  
  // Employment details
  payType: text("pay_type"), // 'salary', 'hourly', 'contract'
  payRate: decimal("pay_rate", { precision: 10, scale: 2 }),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00"),
  status: text("status").notNull().default("active"), // 'active', 'archived'
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Payroll runs
export const payrollRuns = pgTable("payroll_runs", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  payPeriodStart: timestamp("pay_period_start").notNull(),
  payPeriodEnd: timestamp("pay_period_end").notNull(),
  status: text("status").notNull().default("draft"), // 'draft', 'processed', 'paid'
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Individual payroll entries
export const payrollEntries = pgTable("payroll_entries", {
  id: serial("id").primaryKey(),
  payrollRunId: integer("payroll_run_id").notNull(),
  userId: integer("user_id").notNull(),
  grossPay: decimal("gross_pay", { precision: 10, scale: 2 }).notNull(),
  deductions: decimal("deductions", { precision: 10, scale: 2 }).default("0.00"),
  netPay: decimal("net_pay", { precision: 10, scale: 2 }).notNull(),
  hoursWorked: decimal("hours_worked", { precision: 5, scale: 2 }),
  adjustments: json("adjustments").$type<Array<{type: string, amount: number, description: string}>>(),
  status: text("status").notNull().default("pending"), // 'pending', 'paid'
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Invoices
export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  organizationId: integer("organization_id").notNull(),
  description: text("description").notNull(),
  lineItems: json("line_items").$type<Array<{description: string, quantity: number, rate: number, amount: number}>>().notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // 'pending', 'approved', 'rejected', 'paid'
  rejectionReason: text("rejection_reason"),
  attachments: text("attachments").array(),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
  reviewedAt: timestamp("reviewed_at"),
  paidAt: timestamp("paid_at"),
});

// Sponsorships - Enhanced
export const sponsorships = pgTable("sponsorships", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  sponsorName: text("sponsor_name").notNull(),
  brandContact: text("brand_contact").notNull(),
  brandEmail: text("brand_email").notNull(),
  contractId: text("contract_id").notNull().unique(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  organizationCut: decimal("organization_cut", { precision: 10, scale: 2 }).notNull(),
  distributedAmount: decimal("distributed_amount", { precision: 10, scale: 2 }).default("0.00"),
  status: text("status").notNull().default("active"), // 'active', 'ended', 'pending', 'negotiation', 'rejected'
  category: text("category").notNull().default("General"), // Hardware, Software, Beverage, etc.
  priority: text("priority").notNull().default("medium"), // high, medium, low
  description: text("description"),
  goals: text("goals").array().notNull().default([]),
  deliverables: text("deliverables").array().notNull().default([]),
  paymentTerms: text("payment_terms"),
  monthlyPayment: decimal("monthly_payment", { precision: 10, scale: 2 }).default("0.00"),
  currency: text("currency").notNull().default("USD"),
  progressPercentage: integer("progress_percentage").notNull().default(0),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Sponsorship distributions
export const sponsorshipDistributions = pgTable("sponsorship_distributions", {
  id: serial("id").primaryKey(),
  sponsorshipId: integer("sponsorship_id").notNull(),
  userId: integer("user_id").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description").notNull(),
  distributedAt: timestamp("distributed_at").notNull().defaultNow(),
});

// Sponsorship Update Notes
export const sponsorshipNotes = pgTable("sponsorship_notes", {
  id: serial("id").primaryKey(),
  sponsorshipId: integer("sponsorship_id").notNull().references(() => sponsorships.id),
  authorId: integer("author_id").notNull().references(() => users.id),
  noteType: text("note_type").notNull(), // brand_note, team_note, general, milestone
  content: text("content").notNull(),
  isPrivate: boolean("is_private").notNull().default(false),
  attachments: text("attachments").array().default([]),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Sponsorship Documents
export const sponsorshipDocuments = pgTable("sponsorship_documents", {
  id: serial("id").primaryKey(),
  sponsorshipId: integer("sponsorship_id").notNull().references(() => sponsorships.id),
  uploadedBy: integer("uploaded_by").notNull().references(() => users.id),
  fileName: text("file_name").notNull(),
  fileUrl: text("file_url"),
  documentLink: text("document_link"),
  documentType: text("document_type").notNull(), // contract, amendment, deliverable, report, media, proof
  description: text("description"),
  fileSize: integer("file_size"), // in bytes
  mimeType: text("mime_type"),
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
});

// Sponsorship Progress Tracking
export const sponsorshipProgress = pgTable("sponsorship_progress", {
  id: serial("id").primaryKey(),
  sponsorshipId: integer("sponsorship_id").notNull().references(() => sponsorships.id),
  goalIndex: integer("goal_index").notNull(),
  goalDescription: text("goal_description").notNull(),
  progressPercentage: integer("progress_percentage").notNull().default(0),
  status: text("status").notNull().default("pending"), // pending, in_progress, completed, overdue, cancelled
  dueDate: timestamp("due_date"),
  completedDate: timestamp("completed_date"),
  notes: text("notes"),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
  updatedBy: integer("updated_by").notNull().references(() => users.id),
});

// Attendance tracking
export const attendanceRecords = pgTable("attendance_records", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  checkInTime: timestamp("check_in_time").notNull(),
  checkOutTime: timestamp("check_out_time"),
  checkInNotes: text("check_in_notes"),
  checkOutNotes: text("check_out_notes"),
  totalHours: decimal("total_hours", { precision: 5, scale: 2 }),
  date: timestamp("date").notNull(),
});

// Transactions (updated for GT Pay Now)
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  userId: integer("user_id"),
  type: text("type").notNull(), // 'payroll', 'invoice', 'sponsorship', 'funding', 'withdrawal'
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("completed"), // 'completed', 'pending', 'failed'
  relatedId: integer("related_id"), // ID of related record (payroll_entry, invoice, etc.)
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// AI Insights
export const aiInsights = pgTable("ai_insights", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  type: text("type").notNull(), // 'prediction', 'alert', 'opportunity'
  title: text("title").notNull(),
  description: text("description").notNull(),
  data: json("data"),
  priority: text("priority").notNull().default("medium"), // 'low', 'medium', 'high'
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Awards system
export const awards = pgTable("awards", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull().references(() => organizations.id),
  createdBy: integer("created_by").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(), // performance, attendance, goals, custom
  criteria: text("criteria"), // AI evaluation criteria
  cashBonus: decimal("cash_bonus", { precision: 10, scale: 2 }), // per recipient
  imageUrl: text("image_url"),
  metadata: json("metadata"), // additional award details
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const awardRecipients = pgTable("award_recipients", {
  id: serial("id").primaryKey(),
  awardId: integer("award_id").notNull().references(() => awards.id),
  recipientId: integer("recipient_id").notNull().references(() => users.id),
  awardedBy: integer("awarded_by").notNull().references(() => users.id),
  reason: text("reason"), // specific reason for this recipient
  cashAmount: decimal("cash_amount", { precision: 10, scale: 2 }), // actual bonus amount
  status: text("status").default("pending"), // pending, awarded, claimed
  claimedAt: timestamp("claimed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Contracts
export const contracts = pgTable("contracts", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  contractNumber: text("contract_number").notNull().unique(),
  title: text("title").notNull(),
  type: text("type").notNull(), // player_transfer, employment, sponsorship, coaching, content_creator, consultant, freelancer
  tier: text("tier").notNull().default("normal"), // normal, pro
  status: text("status").notNull().default("draft"), // draft, sent, pending, active, expired, terminated, archived
  mode: text("mode").notNull().default("hybrid"), // online, offline, hybrid
  
  // Parties
  ownerId: integer("owner_id").notNull(),
  memberId: integer("member_id").notNull(),
  
  // Timeline
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  duration: integer("duration"), // in days
  autoRenew: boolean("auto_renew").default(false),
  renewalPeriod: integer("renewal_period"), // in days
  
  // Financial Terms
  baseSalary: decimal("base_salary", { precision: 12, scale: 2 }),
  currency: text("currency").default("USD"),
  paymentFrequency: text("payment_frequency").default("monthly"), // monthly, weekly, per_event, per_deliverable
  signingBonus: decimal("signing_bonus", { precision: 12, scale: 2 }),
  terminationFee: decimal("termination_fee", { precision: 12, scale: 2 }),
  
  // Pro Features
  performanceBonuses: json("performance_bonuses"), // [{metric, threshold, amount, type}]
  kpiTargets: json("kpi_targets"), // {daily: [], weekly: [], monthly: []}
  penaltyClauses: json("penalty_clauses"), // [{condition, penalty, amount}]
  
  // Game-specific (for esports)
  games: text("games").array(),
  
  // Content
  expectations: text("expectations"),
  obligations: text("obligations"),
  specialConditions: text("special_conditions"),
  clauses: json("clauses"), // [{type, title, content}]
  
  // Documents
  documentUrl: text("document_url"),
  documentVersion: integer("document_version").default(1),
  
  // Workflow
  reminderDays: integer("reminder_days").default(30),
  terminationReason: text("termination_reason"),
  terminationDate: timestamp("termination_date"),
  
  // Metadata
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const contractOffers = pgTable("contract_offers", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  offerNumber: text("offer_number").notNull().unique(),
  senderId: integer("sender_id").notNull(),
  recipientId: integer("recipient_id").notNull(),
  contractId: integer("contract_id"),
  
  status: text("status").notNull().default("pending"), // pending, accepted, rejected, modified, withdrawn
  type: text("type").notNull(), // new_contract, renewal, modification, transfer
  
  // Proposed Terms (same structure as contracts)
  proposedTerms: json("proposed_terms"),
  
  // Negotiation
  message: text("message"),
  changesRequested: text("changes_requested"),
  parentOfferId: integer("parent_offer_id"),
  
  // Response
  responseMessage: text("response_message"),
  responseDate: timestamp("response_date"),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export const contractDocuments = pgTable("contract_documents", {
  id: serial("id").primaryKey(),
  contractId: integer("contract_id").notNull(),
  fileName: text("file_name").notNull(),
  fileUrl: text("file_url").notNull(),
  fileType: text("file_type").notNull(),
  fileSize: integer("file_size"),
  version: integer("version").default(1),
  uploadedBy: integer("uploaded_by").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const contractAuditLog = pgTable("contract_audit_log", {
  id: serial("id").primaryKey(),
  contractId: integer("contract_id").notNull(),
  userId: integer("user_id").notNull(),
  action: text("action").notNull(), // created, modified, sent, signed, terminated, renewed, etc.
  description: text("description").notNull(),
  oldValues: json("old_values"),
  newValues: json("new_values"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export const contractMessages = pgTable("contract_messages", {
  id: serial("id").primaryKey(),
  contractId: integer("contract_id").notNull(),
  senderId: integer("sender_id").notNull(),
  message: text("message").notNull(),
  messageType: text("message_type").default("text"), // text, file, system
  fileUrl: text("file_url"),
  isRead: boolean("is_read").default(false),
  readBy: json("read_by"), // [{userId, readAt}]
  createdAt: timestamp("created_at").notNull().defaultNow()
});

// Goals Management System
export const goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  organizationId: integer("organization_id").notNull(),
  contractId: integer("contract_id"), // nullable for non-contract goals
  title: text("title").notNull(),
  description: text("description"),
  goalType: text("goal_type").notNull(), // 'contract-linked', 'custom', 'sponsorship', 'partnership', 'esports-offer'
  contractPlan: text("contract_plan"), // 'normal', 'pro' - for billing
  goalPeriod: text("goal_period").notNull(), // 'daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'anytime'
  assignedTo: text("assigned_to").array().notNull(), // user IDs, team IDs, role names
  status: text("status").notNull().default("draft"), // 'draft', 'pending', 'active', 'completed', 'overdue', 'disputed', 'archived'
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"), // nullable for 'anytime' goals
  daysRemaining: integer("days_remaining"),
  progressPercentage: decimal("progress_percentage", { precision: 5, scale: 2 }).default("0.00"),
  
  // Compensation & Rewards
  baseCompensation: decimal("base_compensation", { precision: 10, scale: 2 }),
  currency: text("currency").default("USD"),
  nonMonetaryRewards: text("non_monetary_rewards"), // JSON string
  
  // Performance Metrics
  performanceMetrics: json("performance_metrics").$type<Array<{
    id: string;
    name: string;
    type: 'numerical' | 'percentage' | 'boolean' | 'count' | 'custom';
    targetValue: number;
    currentValue?: number;
    unit: string;
    proofRequired: boolean;
    proofType: 'file' | 'link' | 'gamers-tag' | 'manual';
    gamersTagDataPoint?: string;
    verificationMethod: 'automated' | 'manual';
    allowedFileTypes?: string[];
    maxFileSize?: number;
    linkFormat?: string;
    inputFieldType?: 'text' | 'number' | 'date';
  }>>(),
  
  // Bonuses & Penalties
  performanceBonuses: json("performance_bonuses").$type<Array<{
    id: string;
    type: 'flat' | 'percentage' | 'custom';
    amount: number;
    triggerMetric: string;
    description: string;
  }>>(),
  
  penaltyClauses: json("penalty_clauses").$type<Array<{
    id: string;
    type: 'flat' | 'percentage' | 'warning' | 'review';
    amount?: number;
    condition: string;
    description: string;
  }>>(),
  
  // Metadata
  createdBy: integer("created_by").notNull(),
  metadata: json("metadata"), // additional data
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Goal Submissions & Proofs
export const goalSubmissions = pgTable("goal_submissions", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull(),
  userId: integer("user_id").notNull(),
  metricId: text("metric_id").notNull(), // references performanceMetrics array id
  submissionType: text("submission_type").notNull(), // 'file', 'link', 'manual', 'gamers-tag'
  submissionValue: text("submission_value"), // file path, URL, or manual input
  submissionData: json("submission_data"), // additional structured data
  attachments: text("attachments").array(),
  status: text("status").notNull().default("pending"), // 'pending', 'approved', 'rejected', 'requires-revision'
  adminNotes: text("admin_notes"),
  verifiedBy: integer("verified_by"),
  verifiedAt: timestamp("verified_at"),
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
});

// Goal Progress Tracking
export const goalProgress = pgTable("goal_progress", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull(),
  userId: integer("user_id").notNull(),
  metricId: text("metric_id").notNull(),
  previousValue: decimal("previous_value", { precision: 10, scale: 2 }),
  currentValue: decimal("current_value", { precision: 10, scale: 2 }).notNull(),
  progressPercentage: decimal("progress_percentage", { precision: 5, scale: 2 }),
  updatedBy: integer("updated_by").notNull(),
  notes: text("notes"),
  isAutomated: boolean("is_automated").default(false), // true if updated via Gamers Tag sync
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Goal Verification Queue
export const goalVerificationQueue = pgTable("goal_verification_queue", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull(),
  submissionId: integer("submission_id").notNull(),
  priority: text("priority").notNull().default("normal"), // 'low', 'normal', 'high', 'urgent'
  assignedTo: integer("assigned_to"), // admin/verifier user ID
  status: text("status").notNull().default("pending"), // 'pending', 'in-review', 'completed'
  dueDate: timestamp("due_date"),
  escalatedAt: timestamp("escalated_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Goal Comments & Communication
export const goalComments = pgTable("goal_comments", {
  id: serial("id").primaryKey(),
  goalId: integer("goal_id").notNull(),
  userId: integer("user_id").notNull(),
  comment: text("comment").notNull(),
  commentType: text("comment_type").default("general"), // 'general', 'submission', 'verification', 'dispute'
  replyTo: integer("reply_to"), // for threaded comments
  attachments: text("attachments").array(),
  isInternal: boolean("is_internal").default(false), // admin-only comments
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Gamers Tag Integration Data
export const gamersTagData = pgTable("gamers_tag_data", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  dataPoint: text("data_point").notNull(), // e.g., 'total_stream_hours', 'tournament_kd_ratio'
  platform: text("platform"), // 'twitch', 'youtube', 'valorant', etc.
  value: decimal("value", { precision: 15, scale: 4 }).notNull(),
  unit: text("unit"),
  lastSyncedAt: timestamp("last_synced_at").notNull(),
  metadata: json("metadata"), // additional platform-specific data
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Notifications System
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(), // 'contract', 'sponsorship', 'goal', 'payment', 'team', 'system', 'invite'
  category: text("category").notNull(), // 'info', 'success', 'warning', 'error', 'action_required'
  priority: text("priority").notNull().default("medium"), // 'low', 'medium', 'high', 'urgent'
  isRead: boolean("is_read").notNull().default(false),
  routeTo: text("route_to"), // Specific page route for navigation
  relatedId: integer("related_id"), // ID of related entity (contract, sponsorship, etc.)
  metadata: json("metadata"), // Additional data like action buttons, images, etc.
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at"), // Auto-cleanup old notifications
});

// Invites System
export const invites = pgTable("invites", {
  id: serial("id").primaryKey(),
  fromUserId: integer("from_user_id").notNull().references(() => users.id),
  toUserId: integer("to_user_id").references(() => users.id), // null if sent to external email
  toEmail: text("to_email"), // for external invites
  organizationId: integer("organization_id").notNull().references(() => users.id), // the org extending the invite
  inviteType: text("invite_type").notNull(), // 'team_member', 'contract', 'sponsorship', 'goal', 'collaboration'
  title: text("title").notNull(),
  description: text("description").notNull(),
  status: text("status").notNull().default("pending"), // 'pending', 'accepted', 'declined', 'expired'
  relatedId: integer("related_id"), // ID of related entity
  relatedType: text("related_type"), // 'contract', 'sponsorship', 'goal', etc.
  permissions: json("permissions"), // What permissions are being offered
  metadata: json("metadata"), // Additional invite data
  inviteToken: text("invite_token").unique(), // for external invites
  expiresAt: timestamp("expires_at").notNull(),
  respondedAt: timestamp("responded_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertOrganizationSchema = createInsertSchema(organizations).omit({
  id: true,
  createdAt: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  joinedAt: true,
});

export const insertPayrollRunSchema = createInsertSchema(payrollRuns).omit({
  id: true,
  createdAt: true,
});

export const insertPayrollEntrySchema = createInsertSchema(payrollEntries).omit({
  id: true,
  createdAt: true,
});

export const insertInvoiceSchema = createInsertSchema(invoices).omit({
  id: true,
  submittedAt: true,
  reviewedAt: true,
  paidAt: true,
});

export const insertSponsorshipSchema = createInsertSchema(sponsorships).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSponsorshipDistributionSchema = createInsertSchema(sponsorshipDistributions).omit({
  id: true,
  distributedAt: true,
});

export const insertSponsorshipNoteSchema = createInsertSchema(sponsorshipNotes).omit({
  id: true,
  createdAt: true,
});

export const insertSponsorshipDocumentSchema = createInsertSchema(sponsorshipDocuments).omit({
  id: true,
  uploadedAt: true,
});

export const insertSponsorshipProgressSchema = createInsertSchema(sponsorshipProgress).omit({
  id: true,
  lastUpdated: true,
});

export const insertAttendanceRecordSchema = createInsertSchema(attendanceRecords).omit({
  id: true,
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({
  id: true,
  createdAt: true,
});

export const insertAIInsightSchema = createInsertSchema(aiInsights).omit({
  id: true,
  createdAt: true,
});

export const insertAwardSchema = createInsertSchema(awards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAwardRecipientSchema = createInsertSchema(awardRecipients).omit({
  id: true,
  createdAt: true,
});

export const insertContractSchema = createInsertSchema(contracts).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertContractOfferSchema = createInsertSchema(contractOffers).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertContractDocumentSchema = createInsertSchema(contractDocuments).omit({
  id: true,
  createdAt: true
});

export const insertContractAuditLogSchema = createInsertSchema(contractAuditLog).omit({
  id: true,
  createdAt: true
});

export const insertContractMessageSchema = createInsertSchema(contractMessages).omit({
  id: true,
  createdAt: true
});

export const insertNotificationSchema = createInsertSchema(notifications).omit({
  id: true,
  createdAt: true
});

export const insertInviteSchema = createInsertSchema(invites).omit({
  id: true,
  createdAt: true
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertGoalSubmissionSchema = createInsertSchema(goalSubmissions).omit({
  id: true,
  submittedAt: true
});

export const insertGoalProgressSchema = createInsertSchema(goalProgress).omit({
  id: true,
  updatedAt: true
});

export const insertGoalVerificationQueueSchema = createInsertSchema(goalVerificationQueue).omit({
  id: true,
  createdAt: true
});

export const insertGoalCommentSchema = createInsertSchema(goalComments).omit({
  id: true,
  createdAt: true
});

export const insertGamersTagDataSchema = createInsertSchema(gamersTagData).omit({
  id: true,
  createdAt: true
});

// Types
export type InsertOrganization = z.infer<typeof insertOrganizationSchema>;
export type Organization = typeof organizations.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertPayrollRun = z.infer<typeof insertPayrollRunSchema>;
export type PayrollRun = typeof payrollRuns.$inferSelect;

export type InsertPayrollEntry = z.infer<typeof insertPayrollEntrySchema>;
export type PayrollEntry = typeof payrollEntries.$inferSelect;

export type InsertInvoice = z.infer<typeof insertInvoiceSchema>;
export type Invoice = typeof invoices.$inferSelect;

export type InsertSponsorship = z.infer<typeof insertSponsorshipSchema>;
export type Sponsorship = typeof sponsorships.$inferSelect;

export type InsertSponsorshipDistribution = z.infer<typeof insertSponsorshipDistributionSchema>;
export type SponsorshipDistribution = typeof sponsorshipDistributions.$inferSelect;

export type InsertSponsorshipNote = z.infer<typeof insertSponsorshipNoteSchema>;
export type SponsorshipNote = typeof sponsorshipNotes.$inferSelect;

export type InsertSponsorshipDocument = z.infer<typeof insertSponsorshipDocumentSchema>;
export type SponsorshipDocument = typeof sponsorshipDocuments.$inferSelect;

export type InsertSponsorshipProgress = z.infer<typeof insertSponsorshipProgressSchema>;
export type SponsorshipProgress = typeof sponsorshipProgress.$inferSelect;

export type InsertAttendanceRecord = z.infer<typeof insertAttendanceRecordSchema>;
export type AttendanceRecord = typeof attendanceRecords.$inferSelect;

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

export type InsertAIInsight = z.infer<typeof insertAIInsightSchema>;
export type AIInsight = typeof aiInsights.$inferSelect;

export type InsertAward = z.infer<typeof insertAwardSchema>;
export type Award = typeof awards.$inferSelect;

export type InsertAwardRecipient = z.infer<typeof insertAwardRecipientSchema>;
export type AwardRecipient = typeof awardRecipients.$inferSelect;

export type InsertContract = z.infer<typeof insertContractSchema>;
export type Contract = typeof contracts.$inferSelect;

export type InsertContractOffer = z.infer<typeof insertContractOfferSchema>;
export type ContractOffer = typeof contractOffers.$inferSelect;

export type InsertContractDocument = z.infer<typeof insertContractDocumentSchema>;
export type ContractDocument = typeof contractDocuments.$inferSelect;

export type InsertContractAuditLog = z.infer<typeof insertContractAuditLogSchema>;
export type ContractAuditLog = typeof contractAuditLog.$inferSelect;

export type InsertContractMessage = z.infer<typeof insertContractMessageSchema>;
export type ContractMessage = typeof contractMessages.$inferSelect;

export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type Goal = typeof goals.$inferSelect;

export type InsertGoalSubmission = z.infer<typeof insertGoalSubmissionSchema>;
export type GoalSubmission = typeof goalSubmissions.$inferSelect;

export type InsertGoalProgress = z.infer<typeof insertGoalProgressSchema>;
export type GoalProgress = typeof goalProgress.$inferSelect;

export type InsertGoalVerificationQueue = z.infer<typeof insertGoalVerificationQueueSchema>;
export type GoalVerificationQueue = typeof goalVerificationQueue.$inferSelect;

export type InsertGoalComment = z.infer<typeof insertGoalCommentSchema>;
export type GoalComment = typeof goalComments.$inferSelect;

export type InsertGamersTagData = z.infer<typeof insertGamersTagDataSchema>;
export type GamersTagData = typeof gamersTagData.$inferSelect;
