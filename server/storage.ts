import { 
  users, transactions, type User, type InsertUser, type Transaction, type InsertTransaction,
  contracts, type Contract, type InsertContract,
  contractOffers, type ContractOffer, type InsertContractOffer,
  contractDocuments, type ContractDocument, type InsertContractDocument,
  contractAuditLog, type ContractAuditLog, type InsertContractAuditLog,
  contractMessages, type ContractMessage, type InsertContractMessage,
  goals, type Goal, type InsertGoal,
  goalSubmissions, type GoalSubmission, type InsertGoalSubmission,
  goalProgress, type GoalProgress, type InsertGoalProgress,
  goalVerificationQueue, type GoalVerificationQueue, type InsertGoalVerificationQueue,
  goalComments, type GoalComment, type InsertGoalComment,
  gamersTagData, type GamersTagData, type InsertGamersTagData,
  sponsorships, type Sponsorship, type InsertSponsorship,
  sponsorshipNotes, type SponsorshipNote, type InsertSponsorshipNote,
  sponsorshipDocuments, type SponsorshipDocument, type InsertSponsorshipDocument,
  sponsorshipProgress, type SponsorshipProgress, type InsertSponsorshipProgress
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: number, balance: string): Promise<User | undefined>;
  
  // Transactions
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByUserId(userId: number): Promise<Transaction[]>;
  getAllTransactions(): Promise<Transaction[]>;
  
  // Contracts
  createContract(contract: InsertContract): Promise<Contract>;
  getContract(id: number): Promise<Contract | undefined>;
  getContractsByOrganization(organizationId: number): Promise<Contract[]>;
  getContractsByMember(memberId: number): Promise<Contract[]>;
  updateContract(id: number, updates: Partial<Contract>): Promise<Contract | undefined>;
  deleteContract(id: number): Promise<boolean>;
  
  // Contract Offers
  createContractOffer(offer: InsertContractOffer): Promise<ContractOffer>;
  getContractOffer(id: number): Promise<ContractOffer | undefined>;
  getContractOffersBySender(senderId: number): Promise<ContractOffer[]>;
  getContractOffersByRecipient(recipientId: number): Promise<ContractOffer[]>;
  updateContractOffer(id: number, updates: Partial<ContractOffer>): Promise<ContractOffer | undefined>;
  
  // Contract Documents
  createContractDocument(document: InsertContractDocument): Promise<ContractDocument>;
  getContractDocuments(contractId: number): Promise<ContractDocument[]>;
  deleteContractDocument(id: number): Promise<boolean>;
  
  // Contract Audit Log
  createContractAuditLog(log: InsertContractAuditLog): Promise<ContractAuditLog>;
  getContractAuditLog(contractId: number): Promise<ContractAuditLog[]>;
  
  // Contract Messages
  createContractMessage(message: InsertContractMessage): Promise<ContractMessage>;
  getContractMessages(contractId: number): Promise<ContractMessage[]>;
  markContractMessageAsRead(messageId: number, userId: number): Promise<boolean>;
  
  // Goals Management
  createGoal(goal: InsertGoal): Promise<Goal>;
  getGoal(id: number): Promise<Goal | undefined>;
  getGoalsByOrganization(organizationId: number): Promise<Goal[]>;
  getGoalsByAssignee(userId: number): Promise<Goal[]>;
  updateGoal(id: number, updates: Partial<Goal>): Promise<Goal | undefined>;
  deleteGoal(id: number): Promise<boolean>;
  updateGoalProgress(goalId: number, progressPercentage: number): Promise<boolean>;
  
  // Goal Submissions
  createGoalSubmission(submission: InsertGoalSubmission): Promise<GoalSubmission>;
  getGoalSubmission(id: number): Promise<GoalSubmission | undefined>;
  getGoalSubmissionsByGoal(goalId: number): Promise<GoalSubmission[]>;
  getGoalSubmissionsByUser(userId: number): Promise<GoalSubmission[]>;
  updateGoalSubmission(id: number, updates: Partial<GoalSubmission>): Promise<GoalSubmission | undefined>;
  
  // Goal Progress Tracking
  createGoalProgress(progress: InsertGoalProgress): Promise<GoalProgress>;
  getGoalProgressHistory(goalId: number): Promise<GoalProgress[]>;
  getLatestGoalProgress(goalId: number, userId: number): Promise<GoalProgress | undefined>;
  
  // Goal Verification Queue
  createGoalVerificationQueueItem(item: InsertGoalVerificationQueue): Promise<GoalVerificationQueue>;
  getGoalVerificationQueue(organizationId: number): Promise<GoalVerificationQueue[]>;
  updateVerificationQueueItem(id: number, updates: Partial<GoalVerificationQueue>): Promise<GoalVerificationQueue | undefined>;
  
  // Goal Comments
  createGoalComment(comment: InsertGoalComment): Promise<GoalComment>;
  getGoalComments(goalId: number): Promise<GoalComment[]>;
  
  // Gamers Tag Data
  createGamersTagData(data: InsertGamersTagData): Promise<GamersTagData>;
  getGamersTagDataByUser(userId: number): Promise<GamersTagData[]>;
  updateGamersTagData(userId: number, dataPoint: string, value: number): Promise<GamersTagData | undefined>;
  
  // Enhanced Sponsorship Management
  getSponsorship(id: number): Promise<Sponsorship | undefined>;
  getSponsorshipsByOrganization(organizationId: number): Promise<Sponsorship[]>;
  getSponsorshipsByStatus(organizationId: number, status: string): Promise<Sponsorship[]>;
  updateSponsorship(id: number, updates: Partial<Sponsorship>): Promise<Sponsorship | undefined>;
  deleteSponsorship(id: number): Promise<boolean>;
  
  // Sponsorship Notes
  createSponsorshipNote(note: InsertSponsorshipNote): Promise<SponsorshipNote>;
  getSponsorshipNotes(sponsorshipId: number): Promise<SponsorshipNote[]>;
  getSponsorshipNotesByType(sponsorshipId: number, noteType: string): Promise<SponsorshipNote[]>;
  updateSponsorshipNote(id: number, updates: Partial<SponsorshipNote>): Promise<SponsorshipNote | undefined>;
  deleteSponsorshipNote(id: number): Promise<boolean>;
  
  // Sponsorship Documents
  createSponsorshipDocument(document: InsertSponsorshipDocument): Promise<SponsorshipDocument>;
  getSponsorshipDocuments(sponsorshipId: number): Promise<SponsorshipDocument[]>;
  getSponsorshipDocumentsByType(sponsorshipId: number, documentType: string): Promise<SponsorshipDocument[]>;
  deleteSponsorshipDocument(id: number): Promise<boolean>;
  
  // Sponsorship Progress
  createSponsorshipProgress(progress: InsertSponsorshipProgress): Promise<SponsorshipProgress>;
  getSponsorshipProgress(sponsorshipId: number): Promise<SponsorshipProgress[]>;
  updateSponsorshipProgress(id: number, updates: Partial<SponsorshipProgress>): Promise<SponsorshipProgress | undefined>;
  updateSponsorshipOverallProgress(sponsorshipId: number, progressPercentage: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private transactions: Map<number, Transaction>;
  private contracts: Map<number, Contract>;
  private contractOffers: Map<number, ContractOffer>;
  private contractDocuments: Map<number, ContractDocument>;
  private contractAuditLog: Map<number, ContractAuditLog>;
  private contractMessages: Map<number, ContractMessage>;
  private sponsorships: Map<number, Sponsorship>;
  private sponsorshipNotes: Map<number, SponsorshipNote>;
  private sponsorshipDocuments: Map<number, SponsorshipDocument>;
  private sponsorshipProgress: Map<number, SponsorshipProgress>;
  private goals: Map<number, Goal>;
  private goalSubmissions: Map<number, GoalSubmission>;
  private goalProgress: Map<number, GoalProgress>;
  private goalVerificationQueue: Map<number, GoalVerificationQueue>;
  private goalComments: Map<number, GoalComment>;
  private gamersTagData: Map<number, GamersTagData>;
  private currentUserId: number;
  private currentTransactionId: number;
  private currentContractId: number;
  private currentContractOfferId: number;
  private currentContractDocumentId: number;
  private currentContractAuditLogId: number;
  private currentContractMessageId: number;
  private currentSponsorshipNoteId: number;
  private currentSponsorshipDocumentId: number;
  private currentSponsorshipProgressId: number;
  private currentGoalId: number;
  private currentGoalSubmissionId: number;
  private currentGoalProgressId: number;
  private currentGoalVerificationQueueId: number;
  private currentGoalCommentId: number;
  private currentGamersTagDataId: number;

  constructor() {
    this.users = new Map();
    this.transactions = new Map();
    this.contracts = new Map();
    this.contractOffers = new Map();
    this.contractDocuments = new Map();
    this.contractAuditLog = new Map();
    this.contractMessages = new Map();
    this.sponsorships = new Map();
    this.sponsorshipNotes = new Map();
    this.sponsorshipDocuments = new Map();
    this.sponsorshipProgress = new Map();
    this.goals = new Map();
    this.goalSubmissions = new Map();
    this.goalProgress = new Map();
    this.goalVerificationQueue = new Map();
    this.goalComments = new Map();
    this.gamersTagData = new Map();
    this.currentUserId = 1;
    this.currentTransactionId = 1;
    this.currentContractId = 1;
    this.currentContractOfferId = 1;
    this.currentContractDocumentId = 1;
    this.currentContractAuditLogId = 1;
    this.currentContractMessageId = 1;
    this.currentSponsorshipNoteId = 1;
    this.currentSponsorshipDocumentId = 1;
    this.currentSponsorshipProgressId = 1;
    this.currentGoalId = 1;
    this.currentGoalSubmissionId = 1;
    this.currentGoalProgressId = 1;
    this.currentGoalVerificationQueueId = 1;
    this.currentGoalCommentId = 1;
    this.currentGamersTagDataId = 1;
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Create sample user
    const sampleUser: User = {
      id: 1,
      email: "alex@example.com",
      password: "hashedpassword",
      realName: "Alex Chen",
      role: "member",
      organizationId: 1,
      gtId: "GT123456",
      gamerName: "ProPlayer_Alex",
      profileImage: "/api/placeholder/100/100",
      bannerImage: "/api/placeholder/400/200",
      bio: "Professional esports player specializing in FPS games",
      skills: ["Valorant", "CS2", "Overwatch"],
      socialLinks: JSON.stringify({
        twitter: "@alex_esports",
        twitch: "alex_streams",
        youtube: "AlexGaming"
      }),
      profileTitle: "Pro Player",
      activeDays: 180,
      payType: "salary",
      payRate: "5000.00",
      balance: "2500.00",
      status: "active",
      createdAt: new Date(),
      joinedAt: new Date()
    };
    this.users.set(1, sampleUser);

    // Sample transactions
    const sampleTransactions: Transaction[] = [
      {
        id: 1,
        organizationId: 1,
        userId: 1,
        type: "payment",
        amount: "500.00",
        description: "Monthly salary",
        status: "completed",
        relatedId: null,
        createdAt: new Date()
      },
      {
        id: 2,
        organizationId: 1,
        userId: 1,
        type: "bonus",
        amount: "200.00",
        description: "Tournament win bonus",
        status: "completed",
        relatedId: null,
        createdAt: new Date()
      },
      {
        id: 3,
        organizationId: 1,
        userId: 1,
        type: "expense",
        amount: "50.00",
        description: "Equipment purchase",
        status: "pending",
        relatedId: null,
        createdAt: new Date()
      }
    ];

    sampleTransactions.forEach(transaction => {
      this.transactions.set(transaction.id, transaction);
    });

    this.currentUserId = 2;
    this.currentTransactionId = 4;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.realName === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = ++this.currentUserId;
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "member",
      gtId: insertUser.gtId || null,
      gamerName: insertUser.gamerName || null,
      profileImage: insertUser.profileImage || null,
      bannerImage: insertUser.bannerImage || null,
      bio: insertUser.bio || null,
      skills: insertUser.skills || null,
      socialLinks: insertUser.socialLinks || null,
      profileTitle: insertUser.profileTitle || null,
      activeDays: insertUser.activeDays || 0,
      payType: insertUser.payType || null,
      payRate: insertUser.payRate || null,
      balance: insertUser.balance || "0.00",
      status: insertUser.status || "active",
      createdAt: new Date(),
      joinedAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserBalance(id: number, balance: string): Promise<User | undefined> {
    const user = this.users.get(id);
    if (user) {
      user.balance = balance;
      this.users.set(id, user);
      return user;
    }
    return undefined;
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const id = ++this.currentTransactionId;
    const transaction: Transaction = {
      ...insertTransaction,
      id,
      status: insertTransaction.status || "pending",
      userId: insertTransaction.userId || null,
      relatedId: insertTransaction.relatedId || null,
      createdAt: new Date()
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  async getTransactionsByUserId(userId: number): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .filter(transaction => transaction.userId === userId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values());
  }

  // Contract Methods
  async createContract(insertContract: InsertContract): Promise<Contract> {
    const id = ++this.currentContractId;
    const contract: Contract = {
      ...insertContract,
      id,
      contractNumber: `CT-${String(id).padStart(6, '0')}`,
      currency: insertContract.currency || "USD",
      mode: insertContract.mode || "hybrid",
      status: insertContract.status || "draft",
      tier: insertContract.tier || "normal",
      startDate: insertContract.startDate || null,
      endDate: insertContract.endDate || null,
      duration: insertContract.duration || null,
      autoRenew: insertContract.autoRenew || false,
      renewalPeriod: insertContract.renewalPeriod || null,
      baseSalary: insertContract.baseSalary || null,
      paymentFrequency: insertContract.paymentFrequency || "monthly",
      signingBonus: insertContract.signingBonus || null,
      terminationFee: insertContract.terminationFee || null,
      performanceBonuses: insertContract.performanceBonuses || null,
      kpiTargets: insertContract.kpiTargets || null,
      penaltyClauses: insertContract.penaltyClauses || null,
      games: insertContract.games || null,
      expectations: insertContract.expectations || null,
      obligations: insertContract.obligations || null,
      specialConditions: insertContract.specialConditions || null,
      clauses: insertContract.clauses || null,
      documentUrl: insertContract.documentUrl || null,
      documentVersion: insertContract.documentVersion || 1,
      reminderDays: insertContract.reminderDays || 30,
      terminationReason: insertContract.terminationReason || null,
      terminationDate: insertContract.terminationDate || null,
      metadata: insertContract.metadata || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.contracts.set(id, contract);
    return contract;
  }

  async getContract(id: number): Promise<Contract | undefined> {
    return this.contracts.get(id);
  }

  async getContractsByOrganization(organizationId: number): Promise<Contract[]> {
    return Array.from(this.contracts.values()).filter(c => c.organizationId === organizationId);
  }

  async getContractsByMember(memberId: number): Promise<Contract[]> {
    return Array.from(this.contracts.values()).filter(c => c.memberId === memberId);
  }

  async updateContract(id: number, updates: Partial<Contract>): Promise<Contract | undefined> {
    const contract = this.contracts.get(id);
    if (contract) {
      const updatedContract = { ...contract, ...updates, updatedAt: new Date() };
      this.contracts.set(id, updatedContract);
      return updatedContract;
    }
    return undefined;
  }

  async deleteContract(id: number): Promise<boolean> {
    return this.contracts.delete(id);
  }

  // Contract Offer Methods
  async createContractOffer(insertOffer: InsertContractOffer): Promise<ContractOffer> {
    const id = ++this.currentContractOfferId;
    const offer: ContractOffer = {
      ...insertOffer,
      id,
      offerNumber: `OF-${String(id).padStart(6, '0')}`,
      status: insertOffer.status || "pending",
      contractId: insertOffer.contractId || null,
      proposedTerms: insertOffer.proposedTerms || {},
      message: insertOffer.message || null,
      changesRequested: insertOffer.changesRequested || null,
      parentOfferId: insertOffer.parentOfferId || null,
      responseMessage: insertOffer.responseMessage || null,
      responseDate: insertOffer.responseDate || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.contractOffers.set(id, offer);
    return offer;
  }

  async getContractOffer(id: number): Promise<ContractOffer | undefined> {
    return this.contractOffers.get(id);
  }

  async getContractOffersBySender(senderId: number): Promise<ContractOffer[]> {
    return Array.from(this.contractOffers.values()).filter(o => o.senderId === senderId);
  }

  async getContractOffersByRecipient(recipientId: number): Promise<ContractOffer[]> {
    return Array.from(this.contractOffers.values()).filter(o => o.recipientId === recipientId);
  }

  async updateContractOffer(id: number, updates: Partial<ContractOffer>): Promise<ContractOffer | undefined> {
    const offer = this.contractOffers.get(id);
    if (offer) {
      const updatedOffer = { ...offer, ...updates, updatedAt: new Date() };
      this.contractOffers.set(id, updatedOffer);
      return updatedOffer;
    }
    return undefined;
  }

  // Contract Document Methods
  async createContractDocument(insertDocument: InsertContractDocument): Promise<ContractDocument> {
    const id = ++this.currentContractDocumentId;
    const document: ContractDocument = {
      ...insertDocument,
      id,
      description: insertDocument.description || null,
      fileSize: insertDocument.fileSize || null,
      version: insertDocument.version || 1,
      createdAt: new Date()
    };
    this.contractDocuments.set(id, document);
    return document;
  }

  async getContractDocuments(contractId: number): Promise<ContractDocument[]> {
    return Array.from(this.contractDocuments.values()).filter(d => d.contractId === contractId);
  }

  async deleteContractDocument(id: number): Promise<boolean> {
    return this.contractDocuments.delete(id);
  }

  // Contract Audit Log Methods
  async createContractAuditLog(insertLog: InsertContractAuditLog): Promise<ContractAuditLog> {
    const id = ++this.currentContractAuditLogId;
    const log: ContractAuditLog = {
      ...insertLog,
      id,
      metadata: insertLog.metadata || {},
      oldValues: insertLog.oldValues || {},
      newValues: insertLog.newValues || {},
      createdAt: new Date()
    };
    this.contractAuditLog.set(id, log);
    return log;
  }

  async getContractAuditLog(contractId: number): Promise<ContractAuditLog[]> {
    return Array.from(this.contractAuditLog.values()).filter(l => l.contractId === contractId);
  }

  // Contract Message Methods
  async createContractMessage(insertMessage: InsertContractMessage): Promise<ContractMessage> {
    const id = ++this.currentContractMessageId;
    const message: ContractMessage = {
      ...insertMessage,
      id,
      isRead: insertMessage.isRead || false,
      fileUrl: insertMessage.fileUrl || null,
      messageType: insertMessage.messageType || "text",
      readBy: insertMessage.readBy || [],
      createdAt: new Date()
    };
    this.contractMessages.set(id, message);
    return message;
  }

  async getContractMessages(contractId: number): Promise<ContractMessage[]> {
    return Array.from(this.contractMessages.values()).filter(m => m.contractId === contractId);
  }

  async markContractMessageAsRead(messageId: number, userId: number): Promise<boolean> {
    const message = this.contractMessages.get(messageId);
    if (message) {
      message.isRead = true;
      const readBy = message.readBy as any[] || [];
      readBy.push({ userId, readAt: new Date() });
      message.readBy = readBy;
      this.contractMessages.set(messageId, message);
      return true;
    }
    return false;
  }

  // Goals Management Methods
  async createGoal(goal: InsertGoal): Promise<Goal> {
    const id = this.currentGoalId++;
    const newGoal: Goal = {
      id,
      organizationId: goal.organizationId,
      contractId: goal.contractId ?? null,
      title: goal.title,
      description: goal.description || null,
      goalType: goal.goalType,
      contractPlan: goal.contractPlan ?? null,
      goalPeriod: goal.goalPeriod,
      assignedTo: goal.assignedTo,
      status: goal.status || 'active',
      startDate: goal.startDate,
      endDate: goal.endDate || null,
      daysRemaining: goal.daysRemaining ?? null,
      progressPercentage: goal.progressPercentage ?? "0.00",
      baseCompensation: goal.baseCompensation ?? null,
      currency: goal.currency ?? "USD",
      nonMonetaryRewards: goal.nonMonetaryRewards ?? null,
      performanceMetrics: (goal.performanceMetrics ?? []) as any,
      performanceBonuses: (goal.performanceBonuses ?? []) as any,
      penaltyClauses: (goal.penaltyClauses ?? null) as any,
      createdBy: goal.createdBy,
      metadata: goal.metadata || null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.goals.set(id, newGoal);
    return newGoal;
  }

  async getGoal(id: number): Promise<Goal | undefined> {
    return this.goals.get(id);
  }

  async getGoalsByOrganization(organizationId: number): Promise<Goal[]> {
    return Array.from(this.goals.values()).filter(g => g.organizationId === organizationId);
  }

  async getGoalsByAssignee(userId: number): Promise<Goal[]> {
    return Array.from(this.goals.values()).filter(g => g.assignedTo.includes(userId.toString()));
  }

  async updateGoal(id: number, updates: Partial<Goal>): Promise<Goal | undefined> {
    const goal = this.goals.get(id);
    if (!goal) return undefined;
    const updated = { ...goal, ...updates, updatedAt: new Date() };
    this.goals.set(id, updated);
    return updated;
  }

  async deleteGoal(id: number): Promise<boolean> {
    return this.goals.delete(id);
  }

  async updateGoalProgress(goalId: number, progressPercentage: number): Promise<boolean> {
    const goal = this.goals.get(goalId);
    if (!goal) return false;
    goal.progressPercentage = progressPercentage.toString();
    goal.updatedAt = new Date();
    this.goals.set(goalId, goal);
    return true;
  }

  // Goal Submissions
  async createGoalSubmission(submission: InsertGoalSubmission): Promise<GoalSubmission> {
    const id = this.currentGoalSubmissionId++;
    const newSubmission: GoalSubmission = {
      id,
      ...submission,
      submissionValue: submission.submissionValue || null,
      submissionData: submission.submissionData || null,
      attachments: submission.attachments || null,
      adminNotes: submission.adminNotes || null,
      verifiedBy: submission.verifiedBy || null,
      verifiedAt: submission.verifiedAt || null,
      status: submission.status || 'pending',
      submittedAt: new Date()
    };
    this.goalSubmissions.set(id, newSubmission);
    return newSubmission;
  }

  async getGoalSubmission(id: number): Promise<GoalSubmission | undefined> {
    return this.goalSubmissions.get(id);
  }

  async getGoalSubmissionsByGoal(goalId: number): Promise<GoalSubmission[]> {
    return Array.from(this.goalSubmissions.values()).filter(s => s.goalId === goalId);
  }

  async getGoalSubmissionsByUser(userId: number): Promise<GoalSubmission[]> {
    return Array.from(this.goalSubmissions.values()).filter(s => s.userId === userId);
  }

  async updateGoalSubmission(id: number, updates: Partial<GoalSubmission>): Promise<GoalSubmission | undefined> {
    const submission = this.goalSubmissions.get(id);
    if (!submission) return undefined;
    const updated = { ...submission, ...updates };
    this.goalSubmissions.set(id, updated);
    return updated;
  }

  // Goal Progress
  async createGoalProgress(progress: InsertGoalProgress): Promise<GoalProgress> {
    const id = this.currentGoalProgressId++;
    const newProgress: GoalProgress = {
      id,
      ...progress,
      progressPercentage: progress.progressPercentage || null,
      previousValue: progress.previousValue || null,
      notes: progress.notes || null,
      isAutomated: progress.isAutomated || null,
      updatedAt: new Date()
    };
    this.goalProgress.set(id, newProgress);
    return newProgress;
  }

  async getGoalProgressHistory(goalId: number): Promise<GoalProgress[]> {
    return Array.from(this.goalProgress.values()).filter(p => p.goalId === goalId);
  }

  async getLatestGoalProgress(goalId: number, userId: number): Promise<GoalProgress | undefined> {
    const progress = Array.from(this.goalProgress.values())
      .filter(p => p.goalId === goalId && p.userId === userId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
    return progress[0];
  }

  // Goal Verification Queue
  async createGoalVerificationQueueItem(item: InsertGoalVerificationQueue): Promise<GoalVerificationQueue> {
    const id = this.currentGoalVerificationQueueId++;
    const newItem: GoalVerificationQueue = {
      id,
      ...item,
      assignedTo: item.assignedTo || null,
      priority: item.priority || 'medium',
      dueDate: item.dueDate || null,
      escalatedAt: item.escalatedAt || null,
      status: item.status || 'pending',
      createdAt: new Date()
    };
    this.goalVerificationQueue.set(id, newItem);
    return newItem;
  }

  async getGoalVerificationQueue(organizationId: number): Promise<GoalVerificationQueue[]> {
    // Get all goals for this organization
    const orgGoalIds = Array.from(this.goals.values())
      .filter(g => g.organizationId === organizationId)
      .map(g => g.id);
    
    // Return verification queue items for those goals
    return Array.from(this.goalVerificationQueue.values())
      .filter(v => orgGoalIds.includes(v.goalId));
  }

  async updateVerificationQueueItem(id: number, updates: Partial<GoalVerificationQueue>): Promise<GoalVerificationQueue | undefined> {
    const item = this.goalVerificationQueue.get(id);
    if (!item) return undefined;
    const updated = { ...item, ...updates };
    this.goalVerificationQueue.set(id, updated);
    return updated;
  }

  // Goal Comments
  async createGoalComment(comment: InsertGoalComment): Promise<GoalComment> {
    const id = this.currentGoalCommentId++;
    const newComment: GoalComment = {
      id,
      ...comment,
      attachments: comment.attachments || null,
      commentType: comment.commentType || null,
      replyTo: comment.replyTo || null,
      isInternal: comment.isInternal || null,
      createdAt: new Date()
    };
    this.goalComments.set(id, newComment);
    return newComment;
  }

  async getGoalComments(goalId: number): Promise<GoalComment[]> {
    return Array.from(this.goalComments.values()).filter(c => c.goalId === goalId);
  }

  // Gamers Tag Data
  async createGamersTagData(data: InsertGamersTagData): Promise<GamersTagData> {
    const id = this.currentGamersTagDataId++;
    const newData: GamersTagData = {
      id,
      ...data,
      metadata: data.metadata ?? null,
      unit: data.unit || null,
      platform: data.platform || null,
      createdAt: new Date(),
      lastSyncedAt: new Date()
    };
    this.gamersTagData.set(id, newData);
    return newData;
  }

  async getGamersTagDataByUser(userId: number): Promise<GamersTagData[]> {
    return Array.from(this.gamersTagData.values()).filter(d => d.userId === userId);
  }

  async updateGamersTagData(userId: number, dataPoint: string, value: number): Promise<GamersTagData | undefined> {
    const data = Array.from(this.gamersTagData.values()).find(d => d.userId === userId && d.dataPoint === dataPoint);
    if (!data) return undefined;
    data.value = value.toString();
    data.lastSyncedAt = new Date();
    this.gamersTagData.set(data.id, data);
    return data;
  }

  // Enhanced Sponsorship Management
  async getSponsorship(id: number): Promise<Sponsorship | undefined> {
    return this.sponsorships.get(id);
  }

  async getSponsorshipsByOrganization(organizationId: number): Promise<Sponsorship[]> {
    return Array.from(this.sponsorships.values()).filter(s => s.organizationId === organizationId);
  }

  async getSponsorshipsByStatus(organizationId: number, status: string): Promise<Sponsorship[]> {
    return Array.from(this.sponsorships.values()).filter(s => s.organizationId === organizationId && s.status === status);
  }

  async updateSponsorship(id: number, updates: Partial<Sponsorship>): Promise<Sponsorship | undefined> {
    const sponsorship = this.sponsorships.get(id);
    if (!sponsorship) return undefined;
    const updated = { ...sponsorship, ...updates };
    this.sponsorships.set(id, updated);
    return updated;
  }

  async deleteSponsorship(id: number): Promise<boolean> {
    return this.sponsorships.delete(id);
  }

  // Sponsorship Notes
  async createSponsorshipNote(note: InsertSponsorshipNote): Promise<SponsorshipNote> {
    const id = this.currentSponsorshipNoteId++;
    const newNote: SponsorshipNote = {
      id,
      ...note,
      attachments: note.attachments || null,
      isPrivate: note.isPrivate ?? false,
      createdAt: new Date()
    };
    this.sponsorshipNotes.set(id, newNote);
    return newNote;
  }

  async getSponsorshipNotes(sponsorshipId: number): Promise<SponsorshipNote[]> {
    return Array.from(this.sponsorshipNotes.values()).filter(n => n.sponsorshipId === sponsorshipId);
  }

  async getSponsorshipNotesByType(sponsorshipId: number, noteType: string): Promise<SponsorshipNote[]> {
    return Array.from(this.sponsorshipNotes.values()).filter(n => n.sponsorshipId === sponsorshipId && n.noteType === noteType);
  }

  async updateSponsorshipNote(id: number, updates: Partial<SponsorshipNote>): Promise<SponsorshipNote | undefined> {
    const note = this.sponsorshipNotes.get(id);
    if (!note) return undefined;
    const updated = { ...note, ...updates };
    this.sponsorshipNotes.set(id, updated);
    return updated;
  }

  async deleteSponsorshipNote(id: number): Promise<boolean> {
    return this.sponsorshipNotes.delete(id);
  }

  // Sponsorship Documents
  async createSponsorshipDocument(document: InsertSponsorshipDocument): Promise<SponsorshipDocument> {
    const id = this.currentSponsorshipDocumentId++;
    const newDoc: SponsorshipDocument = {
      id,
      ...document,
      description: document.description || null,
      fileUrl: document.fileUrl || null,
      fileSize: document.fileSize || null,
      documentLink: document.documentLink || null,
      mimeType: document.mimeType || null,
      uploadedAt: new Date()
    };
    this.sponsorshipDocuments.set(id, newDoc);
    return newDoc;
  }

  async getSponsorshipDocuments(sponsorshipId: number): Promise<SponsorshipDocument[]> {
    return Array.from(this.sponsorshipDocuments.values()).filter(d => d.sponsorshipId === sponsorshipId);
  }

  async getSponsorshipDocumentsByType(sponsorshipId: number, documentType: string): Promise<SponsorshipDocument[]> {
    return Array.from(this.sponsorshipDocuments.values()).filter(d => d.sponsorshipId === sponsorshipId && d.documentType === documentType);
  }

  async updateSponsorshipDocument(id: number, updates: Partial<SponsorshipDocument>): Promise<SponsorshipDocument | undefined> {
    const doc = this.sponsorshipDocuments.get(id);
    if (!doc) return undefined;
    const updated = { ...doc, ...updates };
    this.sponsorshipDocuments.set(id, updated);
    return updated;
  }

  async deleteSponsorshipDocument(id: number): Promise<boolean> {
    return this.sponsorshipDocuments.delete(id);
  }

  // Sponsorship Progress
  async createSponsorshipProgress(progress: InsertSponsorshipProgress): Promise<SponsorshipProgress> {
    const id = this.currentSponsorshipProgressId++;
    const newProgress: SponsorshipProgress = {
      id,
      ...progress,
      status: progress.status || 'pending',
      progressPercentage: progress.progressPercentage ?? 0,
      notes: progress.notes || null,
      dueDate: progress.dueDate || null,
      completedDate: progress.completedDate || null,
      lastUpdated: new Date()
    };
    this.sponsorshipProgress.set(id, newProgress);
    return newProgress;
  }

  async getSponsorshipProgress(sponsorshipId: number): Promise<SponsorshipProgress[]> {
    return Array.from(this.sponsorshipProgress.values()).filter(p => p.sponsorshipId === sponsorshipId);
  }

  async updateSponsorshipProgress(id: number, updates: Partial<SponsorshipProgress>): Promise<SponsorshipProgress | undefined> {
    const progress = this.sponsorshipProgress.get(id);
    if (!progress) return undefined;
    const updated = { ...progress, ...updates };
    this.sponsorshipProgress.set(id, updated);
    return updated;
  }

  async updateSponsorshipOverallProgress(sponsorshipId: number, progressPercentage: number): Promise<boolean> {
    const sponsorship = this.sponsorships.get(sponsorshipId);
    if (!sponsorship) return false;
    sponsorship.progressPercentage = progressPercentage;
    sponsorship.updatedAt = new Date();
    this.sponsorships.set(sponsorshipId, sponsorship);
    return true;
  }

  // Team members
  async getTeamMembers(organizationId: number): Promise<any[]> {
    // Mock team members data
    return [
      {
        id: 1,
        name: "Alex Chen",
        role: "Team Captain",
        type: "member",
        status: "active",
        avatar: "/avatars/alex.jpg",
        email: "alex@team.com",
        phone: "+1 234-567-8901",
        team: "Main Roster",
        joinDate: "2024-01-15",
        salary: "$5,000/month"
      },
      {
        id: 2,
        name: "Sarah Johnson",
        role: "Support Player",
        type: "member",
        status: "active",
        avatar: "/avatars/sarah.jpg",
        email: "sarah@team.com",
        phone: "+1 234-567-8902",
        team: "Main Roster",
        joinDate: "2024-02-20",
        salary: "$4,500/month"
      },
      {
        id: 3,
        name: "Mike Wilson",
        role: "Coach",
        type: "member",
        status: "left",
        avatar: "/avatars/mike.jpg",
        email: "mike@team.com",
        phone: "+1 234-567-8903",
        team: "Coaching Staff",
        joinDate: "2023-11-10",
        leftDate: "2024-12-15",
        salary: "$6,000/month"
      },
      {
        id: 4,
        name: "Red Bull Gaming",
        role: "Title Sponsor",
        type: "brand",
        status: "active",
        avatar: "/brands/redbull.jpg",
        email: "contact@redbull.com",
        phone: "+1 234-567-8904",
        contactPerson: "John Smith",
        sponsorshipValue: "$500,000/year",
        startDate: "2024-01-01"
      },
      {
        id: 5,
        name: "Razer",
        role: "Equipment Partner",
        type: "brand",
        status: "active",
        avatar: "/brands/razer.jpg",
        email: "partner@razer.com",
        phone: "+1 234-567-8905",
        contactPerson: "Emily Davis",
        sponsorshipValue: "$200,000/year",
        startDate: "2024-03-15"
      },
      {
        id: 6,
        name: "Tom Lee",
        role: "Mid Laner",
        type: "member",
        status: "joining",
        avatar: "/avatars/tom.jpg",
        email: "tom@team.com",
        phone: "+1 234-567-8906",
        team: "Academy",
        joinDate: "2025-02-01",
        salary: "$3,500/month"
      },
      {
        id: 7,
        name: "Nike Gaming",
        role: "Apparel Sponsor",
        type: "brand",
        status: "requested",
        avatar: "/brands/nike.jpg",
        email: "gaming@nike.com",
        phone: "+1 234-567-8907",
        contactPerson: "Michael Brown",
        proposedValue: "$350,000/year",
        requestDate: "2025-01-20"
      }
    ];
  }
}

export const storage = new MemStorage();
