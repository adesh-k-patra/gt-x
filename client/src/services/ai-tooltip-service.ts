interface UserContext {
  role: 'admin' | 'member';
  currentPage: string;
  recentActions: string[];
  userData?: any;
  teamData?: any;
  performanceMetrics?: any;
}

interface ContextualInsight {
  id: string;
  title: string;
  description: string;
  tips: string[];
  urgency: 'low' | 'medium' | 'high';
  category: 'performance' | 'financial' | 'workflow' | 'optimization' | 'compliance';
  relatedFeatures: string[];
  quickActions: Array<{
    label: string;
    action: string;
    icon: string;
    priority: number;
  }>;
  aiConfidence: number;
  personalizedMessage?: string;
}

class AITooltipService {
  private static instance: AITooltipService;
  private contextCache: Map<string, ContextualInsight> = new Map();
  private userBehaviorData: Map<string, any> = new Map();

  static getInstance(): AITooltipService {
    if (!AITooltipService.instance) {
      AITooltipService.instance = new AITooltipService();
    }
    return AITooltipService.instance;
  }

  // Track user behavior for better AI suggestions
  trackUserBehavior(action: string, context: any) {
    const userId = context.userId || 'anonymous';
    const currentBehavior = this.userBehaviorData.get(userId) || {
      actions: [],
      preferences: {},
      strugglingAreas: [],
      successfulPatterns: []
    };

    currentBehavior.actions.push({
      action,
      timestamp: Date.now(),
      context
    });

    // Keep only last 100 actions
    if (currentBehavior.actions.length > 100) {
      currentBehavior.actions = currentBehavior.actions.slice(-100);
    }

    this.userBehaviorData.set(userId, currentBehavior);
  }

  // Generate personalized insights based on user context
  async generateContextualInsight(
    context: string,
    userContext: UserContext
  ): Promise<ContextualInsight> {
    const cacheKey = `${context}_${userContext.role}_${userContext.currentPage}`;
    
    if (this.contextCache.has(cacheKey)) {
      return this.contextCache.get(cacheKey)!;
    }

    const insight = await this.generateAIInsight(context, userContext);
    this.contextCache.set(cacheKey, insight);
    
    // Cache for 5 minutes
    setTimeout(() => {
      this.contextCache.delete(cacheKey);
    }, 5 * 60 * 1000);

    return insight;
  }

  private async generateAIInsight(
    context: string,
    userContext: UserContext
  ): Promise<ContextualInsight> {
    // Simulate AI processing with realistic delay
    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));

    const { role, currentPage, userData, teamData, performanceMetrics } = userContext;
    
    // AI-powered insight generation based on context and user data
    const insightGenerators: Record<string, () => ContextualInsight> = {
      'dashboard-overview': () => this.generateDashboardInsight(userContext),
      'payroll-management': () => this.generatePayrollInsight(userContext),
      'contract-creation': () => this.generateContractInsight(userContext),
      'sponsorship-tracking': () => this.generateSponsorshipInsight(userContext),
      'team-management': () => this.generateTeamInsight(userContext),
      'financial-analytics': () => this.generateFinancialInsight(userContext),
      'goal-tracking': () => this.generateGoalInsight(userContext),
      'performance-metrics': () => this.generatePerformanceInsight(userContext),
      'payout-processing': () => this.generatePayoutInsight(userContext),
      'invoice-management': () => this.generateInvoiceInsight(userContext),
      'attendance-tracking': () => this.generateAttendanceInsight(userContext),
      'tournament-management': () => this.generateTournamentInsight(userContext),
    };

    const generator = insightGenerators[context];
    if (generator) {
      return generator();
    }

    // Fallback insight
    return this.generateDefaultInsight(context, userContext);
  }

  private generateDashboardInsight(userContext: UserContext): ContextualInsight {
    const isAdmin = userContext.role === 'admin';
    
    return {
      id: 'dashboard-overview',
      title: isAdmin ? 'Admin Dashboard Mastery' : 'Personal Dashboard Insights',
      description: isAdmin 
        ? 'Your command center for team management, financial oversight, and strategic decision-making.'
        : 'Your personal hub for tracking goals, earnings, and career progression.',
      tips: isAdmin ? [
        'Check the financial health widget daily for cash flow insights',
        'Use AI-powered alerts to stay ahead of team issues',
        'Review performance metrics weekly for team optimization',
        'Set up automated reports for key stakeholders'
      ] : [
        'Track your goal completion rate to maximize bonuses',
        'Monitor earning trends to plan your finances',
        'Check pending requests regularly for faster processing',
        'Use quick actions for common tasks'
      ],
      urgency: 'medium',
      category: 'workflow',
      relatedFeatures: isAdmin 
        ? ['Team Analytics', 'Financial Reports', 'AI Alerts', 'Performance Tracking']
        : ['Goal Tracking', 'Earnings Analysis', 'Request Management', 'Performance Metrics'],
      quickActions: isAdmin ? [
        { label: 'View Team Performance', action: '/admin/analytics/team', icon: 'users', priority: 1 },
        { label: 'Check Financial Health', action: '/admin/treasury', icon: 'dollar-sign', priority: 2 },
        { label: 'Review Pending Tasks', action: '/admin/notifications', icon: 'bell', priority: 3 }
      ] : [
        { label: 'Check My Goals', action: '/member/my-goals', icon: 'target', priority: 1 },
        { label: 'View Earnings', action: '/member/payments', icon: 'dollar-sign', priority: 2 },
        { label: 'Request Payout', action: '/member/payouts', icon: 'credit-card', priority: 3 }
      ],
      aiConfidence: 0.95,
      personalizedMessage: isAdmin 
        ? 'Based on your recent activity, focus on team performance optimization this week.'
        : 'You\'re 85% towards your monthly goal target. Keep up the great work!'
    };
  }

  private generatePayrollInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'payroll-management',
      title: 'Smart Payroll Optimization',
      description: 'Streamline payments with AI-driven automation and compliance tracking.',
      tips: [
        'Use bulk processing during off-peak hours for better performance',
        'Set up automated tax withholdings to ensure compliance',
        'Enable payment notifications to keep team members informed',
        'Review payment patterns to optimize cash flow timing'
      ],
      urgency: 'high',
      category: 'financial',
      relatedFeatures: ['Tax Compliance', 'Bulk Processing', 'Payment Analytics', 'Automated Notifications'],
      quickActions: [
        { label: 'Process Bulk Payments', action: '/admin/payroll/bulk', icon: 'users', priority: 1 },
        { label: 'Generate Tax Report', action: '/admin/payroll/tax-report', icon: 'file-text', priority: 2 },
        { label: 'Setup Automation', action: '/admin/payroll/automation', icon: 'zap', priority: 3 }
      ],
      aiConfidence: 0.92,
      personalizedMessage: 'Detected 12 pending payments. Consider bulk processing to save time.'
    };
  }

  private generateContractInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'contract-creation',
      title: 'AI-Enhanced Contract Intelligence',
      description: 'Create bulletproof contracts with AI-suggested clauses and industry standards.',
      tips: [
        'Use contract templates for 60% faster creation',
        'AI analyzes market rates for competitive compensation',
        'Include milestone-based payments to reduce risk',
        'Set up automated renewal reminders for key contracts'
      ],
      urgency: 'medium',
      category: 'workflow',
      relatedFeatures: ['Smart Templates', 'Market Analysis', 'E-Signatures', 'Renewal Automation'],
      quickActions: [
        { label: 'Browse AI Templates', action: '/admin/contracts/ai-templates', icon: 'sparkles', priority: 1 },
        { label: 'Market Rate Analysis', action: '/admin/contracts/market-rates', icon: 'trending-up', priority: 2 },
        { label: 'Contract Analytics', action: '/admin/contracts/analytics', icon: 'bar-chart', priority: 3 }
      ],
      aiConfidence: 0.88,
      personalizedMessage: 'Your contract approval rate is 95% - higher than industry average of 78%.'
    };
  }

  private generateSponsorshipInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'sponsorship-tracking',
      title: 'Sponsorship ROI Intelligence',
      description: 'Maximize sponsorship value with data-driven insights and performance tracking.',
      tips: [
        'Track deliverable completion rates for better renewals',
        'Use engagement metrics to demonstrate sponsor value',
        'Set up automated progress reports for sponsors',
        'Analyze ROI data to optimize future sponsorship terms'
      ],
      urgency: 'medium',
      category: 'performance',
      relatedFeatures: ['ROI Analytics', 'Engagement Tracking', 'Automated Reports', 'Renewal Optimization'],
      quickActions: [
        { label: 'View ROI Dashboard', action: '/admin/sponsorships/roi', icon: 'trending-up', priority: 1 },
        { label: 'Generate Sponsor Report', action: '/admin/sponsorships/reports', icon: 'file-text', priority: 2 },
        { label: 'Track Deliverables', action: '/admin/sponsorships/deliverables', icon: 'check-square', priority: 3 }
      ],
      aiConfidence: 0.90,
      personalizedMessage: 'Your top sponsor has 94% deliverable completion. Great performance!'
    };
  }

  private generateTeamInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'team-management',
      title: 'Team Optimization Engine',
      description: 'Build high-performing teams with AI-driven insights and management tools.',
      tips: [
        'Use performance analytics to identify top performers',
        'Set up role-based permissions for better security',
        'Enable automated onboarding for new team members',
        'Track team satisfaction metrics for retention'
      ],
      urgency: 'medium',
      category: 'performance',
      relatedFeatures: ['Performance Analytics', 'Role Management', 'Automated Onboarding', 'Satisfaction Tracking'],
      quickActions: [
        { label: 'View Team Analytics', action: '/admin/team/analytics', icon: 'bar-chart', priority: 1 },
        { label: 'Add Team Member', action: '/admin/team/add', icon: 'user-plus', priority: 2 },
        { label: 'Review Permissions', action: '/admin/team/permissions', icon: 'shield', priority: 3 }
      ],
      aiConfidence: 0.87,
      personalizedMessage: 'Team productivity increased 23% this month. Consider expanding the team.'
    };
  }

  private generateFinancialInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'financial-analytics',
      title: 'Financial Intelligence Hub',
      description: 'Make data-driven financial decisions with AI-powered insights and forecasting.',
      tips: [
        'Monitor cash flow trends for better planning',
        'Set up budget alerts to prevent overspending',
        'Use predictive analytics for revenue forecasting',
        'Track ROI across all business activities'
      ],
      urgency: 'high',
      category: 'financial',
      relatedFeatures: ['Cash Flow Forecast', 'Budget Management', 'Predictive Analytics', 'ROI Tracking'],
      quickActions: [
        { label: 'View Cash Flow', action: '/admin/treasury/cash-flow', icon: 'trending-up', priority: 1 },
        { label: 'Set Budget Alert', action: '/admin/treasury/alerts', icon: 'bell', priority: 2 },
        { label: 'Generate Forecast', action: '/admin/treasury/forecast', icon: 'crystal-ball', priority: 3 }
      ],
      aiConfidence: 0.94,
      personalizedMessage: 'Cash flow looking healthy. Consider investing in growth opportunities.'
    };
  }

  private generateGoalInsight(userContext: UserContext): ContextualInsight {
    const isAdmin = userContext.role === 'admin';
    
    return {
      id: 'goal-tracking',
      title: isAdmin ? 'Goal Management System' : 'Personal Achievement Hub',
      description: isAdmin 
        ? 'Track team goals and drive performance with AI-powered goal optimization.'
        : 'Achieve your goals faster with personalized insights and progress tracking.',
      tips: isAdmin ? [
        'Set SMART goals for better achievement rates',
        'Use goal templates for consistency across team',
        'Track goal completion rates to identify trends',
        'Provide regular feedback to boost motivation'
      ] : [
        'Break large goals into smaller, manageable milestones',
        'Submit proof of completion promptly for faster approvals',
        'Use the goal templates to align with team objectives',
        'Track your progress daily for better consistency'
      ],
      urgency: 'medium',
      category: 'performance',
      relatedFeatures: isAdmin 
        ? ['Goal Templates', 'Performance Tracking', 'Team Analytics', 'Feedback System']
        : ['Progress Tracking', 'Milestone Management', 'Achievement Badges', 'Proof Submission'],
      quickActions: isAdmin ? [
        { label: 'Create Team Goal', action: '/admin/goals/create', icon: 'target', priority: 1 },
        { label: 'View Team Progress', action: '/admin/goals/analytics', icon: 'bar-chart', priority: 2 },
        { label: 'Goal Templates', action: '/admin/goals/templates', icon: 'file-text', priority: 3 }
      ] : [
        { label: 'View My Progress', action: '/member/my-goals', icon: 'target', priority: 1 },
        { label: 'Submit Proof', action: '/member/my-goals/submit', icon: 'upload', priority: 2 },
        { label: 'Browse Templates', action: '/member/my-goals/templates', icon: 'file-text', priority: 3 }
      ],
      aiConfidence: 0.91,
      personalizedMessage: isAdmin 
        ? 'Team goal completion rate: 87%. Top performance category: Content Creation.'
        : 'You\'re ahead of schedule on 3 out of 5 goals. Excellent progress!'
    };
  }

  private generatePerformanceInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'performance-metrics',
      title: 'Performance Intelligence',
      description: 'Unlock peak performance with data-driven insights and personalized recommendations.',
      tips: [
        'Focus on your top-performing activities for maximum impact',
        'Identify patterns in your peak performance times',
        'Use comparative analytics to benchmark against team average',
        'Set up performance alerts for real-time optimization'
      ],
      urgency: 'medium',
      category: 'performance',
      relatedFeatures: ['Performance Analytics', 'Comparative Analysis', 'Peak Time Tracking', 'Real-time Alerts'],
      quickActions: [
        { label: 'View Performance Dashboard', action: '/member/analytics', icon: 'bar-chart', priority: 1 },
        { label: 'Compare with Team', action: '/member/analytics/compare', icon: 'users', priority: 2 },
        { label: 'Set Performance Goals', action: '/member/analytics/goals', icon: 'target', priority: 3 }
      ],
      aiConfidence: 0.89,
      personalizedMessage: 'Your performance improved 18% this month. Keep up the momentum!'
    };
  }

  private generatePayoutInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'payout-processing',
      title: 'Smart Payout Management',
      description: 'Optimize your earnings with intelligent payout strategies and instant processing.',
      tips: [
        'Use instant payouts for urgent financial needs',
        'Schedule regular payouts to maintain steady cash flow',
        'Track payout fees to optimize your net earnings',
        'Set up automatic payouts for hassle-free money management'
      ],
      urgency: 'high',
      category: 'financial',
      relatedFeatures: ['Instant Payouts', 'Scheduled Payouts', 'Fee Optimization', 'Automatic Processing'],
      quickActions: [
        { label: 'Request Instant Payout', action: '/member/payouts/instant', icon: 'zap', priority: 1 },
        { label: 'Schedule Payout', action: '/member/payouts/schedule', icon: 'calendar', priority: 2 },
        { label: 'View Payout History', action: '/member/payouts/history', icon: 'history', priority: 3 }
      ],
      aiConfidence: 0.93,
      personalizedMessage: 'You have $1,247 available for payout. Consider instant processing.'
    };
  }

  private generateInvoiceInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'invoice-management',
      title: 'Invoice Automation Hub',
      description: 'Streamline your invoicing process with AI-powered automation and tracking.',
      tips: [
        'Use automated invoicing for recurring payments',
        'Set up payment reminders to reduce late payments',
        'Track invoice status in real-time for better cash flow',
        'Use professional templates to maintain brand consistency'
      ],
      urgency: 'medium',
      category: 'workflow',
      relatedFeatures: ['Automated Invoicing', 'Payment Reminders', 'Status Tracking', 'Professional Templates'],
      quickActions: [
        { label: 'Create Invoice', action: '/admin/invoices/create', icon: 'file-text', priority: 1 },
        { label: 'View Overdue', action: '/admin/invoices/overdue', icon: 'alert-circle', priority: 2 },
        { label: 'Setup Automation', action: '/admin/invoices/automation', icon: 'zap', priority: 3 }
      ],
      aiConfidence: 0.86,
      personalizedMessage: 'You have 3 overdue invoices totaling $2,850. Send reminders now.'
    };
  }

  private generateAttendanceInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'attendance-tracking',
      title: 'Attendance Intelligence',
      description: 'Optimize team productivity with smart attendance tracking and insights.',
      tips: [
        'Track attendance patterns to identify productivity trends',
        'Use geolocation for accurate remote work tracking',
        'Set up automated alerts for attendance issues',
        'Analyze attendance data for better team management'
      ],
      urgency: 'low',
      category: 'workflow',
      relatedFeatures: ['Pattern Analysis', 'Geolocation Tracking', 'Automated Alerts', 'Productivity Insights'],
      quickActions: [
        { label: 'View Attendance Report', action: '/admin/attendance/report', icon: 'calendar', priority: 1 },
        { label: 'Check Team Status', action: '/admin/attendance/status', icon: 'users', priority: 2 },
        { label: 'Setup Alerts', action: '/admin/attendance/alerts', icon: 'bell', priority: 3 }
      ],
      aiConfidence: 0.84,
      personalizedMessage: 'Team attendance rate: 96.2%. Excellent consistency this month.'
    };
  }

  private generateTournamentInsight(userContext: UserContext): ContextualInsight {
    return {
      id: 'tournament-management',
      title: 'Tournament Success Engine',
      description: 'Maximize tournament performance with strategic insights and real-time analytics.',
      tips: [
        'Analyze past tournament performance for strategic planning',
        'Track team preparation metrics for optimal readiness',
        'Monitor opponent analysis data for competitive advantage',
        'Use performance predictions for roster optimization'
      ],
      urgency: 'high',
      category: 'performance',
      relatedFeatures: ['Performance Analysis', 'Preparation Tracking', 'Opponent Analysis', 'Roster Optimization'],
      quickActions: [
        { label: 'View Tournament Dashboard', action: '/admin/tournaments/dashboard', icon: 'trophy', priority: 1 },
        { label: 'Analyze Team Performance', action: '/admin/tournaments/performance', icon: 'bar-chart', priority: 2 },
        { label: 'Plan Strategy', action: '/admin/tournaments/strategy', icon: 'target', priority: 3 }
      ],
      aiConfidence: 0.91,
      personalizedMessage: 'Upcoming tournament in 5 days. Team readiness score: 94%.'
    };
  }

  private generateDefaultInsight(context: string, userContext: UserContext): ContextualInsight {
    return {
      id: 'default-help',
      title: 'AI Assistant',
      description: 'Get smart suggestions and contextual help for optimal platform usage.',
      tips: [
        'Explore all features to maximize your platform benefits',
        'Use keyboard shortcuts for faster navigation',
        'Check notifications regularly for important updates',
        'Contact support for personalized assistance'
      ],
      urgency: 'low',
      category: 'workflow',
      relatedFeatures: ['Help Center', 'Keyboard Shortcuts', 'Notifications', 'Support'],
      quickActions: [
        { label: 'View Help Center', action: '/help', icon: 'help-circle', priority: 1 },
        { label: 'Explore Features', action: '/features', icon: 'compass', priority: 2 },
        { label: 'Contact Support', action: '/support', icon: 'message-circle', priority: 3 }
      ],
      aiConfidence: 0.70,
      personalizedMessage: 'Discover new features to enhance your workflow efficiency.'
    };
  }

  // Clear cache when user context changes significantly
  clearCache() {
    this.contextCache.clear();
  }

  // Get user behavior insights
  getUserBehaviorInsights(userId: string) {
    return this.userBehaviorData.get(userId);
  }
}

export default AITooltipService;