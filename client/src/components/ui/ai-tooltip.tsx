import React, { useState, useEffect, useRef } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { HelpCircle, Sparkles, ChevronRight, X, Info, Lightbulb, Zap, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSmartPosition } from '@/utils/smart-positioning';

interface AITooltipProps {
  children: React.ReactNode;
  context: string;
  userRole?: 'admin' | 'member';
  feature?: string;
  data?: any;
  className?: string;
  trigger?: 'hover' | 'click' | 'both';
  position?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
  size?: 'sm' | 'md' | 'lg';
}

interface AIInsight {
  title: string;
  description: string;
  tips: string[];
  relatedFeatures?: string[];
  quickActions?: Array<{
    label: string;
    action: string;
    icon?: string;
  }>;
}

const AITooltip: React.FC<AITooltipProps> = ({
  children,
  context,
  userRole = 'admin',
  feature,
  data,
  className,
  trigger = 'hover',
  position = 'top',
  size = 'md'
}) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  
  // Use smart positioning hook
  const smartPosition = useSmartPosition(
    triggerRef,
    tooltipRef,
    isOpen && trigger === 'click',
    position === 'auto' ? 'auto' : position
  );

  // Determine the actual position to use
  const actualPosition = position === 'auto' ? ((smartPosition as unknown) as 'top' | 'bottom' | 'left' | 'right') || 'top' : position;

  const generateAIInsight = (context: string, userRole: string, feature?: string, data?: any): AIInsight => {
    // AI-powered contextual help generation based on context
    const insights: Record<string, AIInsight> = {
      'payroll-management': {
        title: 'Smart Payroll Management',
        description: 'Efficiently manage team payments with automated calculations and compliance tracking.',
        tips: [
          'Set up recurring payments to save time',
          'Use bulk processing for multiple team members',
          'Enable automatic tax calculations',
          'Track payment history for compliance'
        ],
        relatedFeatures: ['Tax Reports', 'Payment History', 'Bulk Actions'],
        quickActions: [
          { label: 'Create Bulk Payment', action: '/admin/payroll/bulk', icon: 'users' },
          { label: 'View Payment History', action: '/admin/payroll/history', icon: 'history' }
        ]
      },
      'contract-creation': {
        title: 'AI-Assisted Contract Creation',
        description: 'Create professional contracts with AI-powered templates and clause suggestions.',
        tips: [
          'Use contract templates for faster creation',
          'AI suggests industry-standard clauses',
          'Set up milestone-based payments',
          'Include performance bonuses for better motivation'
        ],
        relatedFeatures: ['Contract Templates', 'E-Signatures', 'Amendment Tracking'],
        quickActions: [
          { label: 'Browse Templates', action: '/admin/contracts/templates', icon: 'file-text' },
          { label: 'Contract Analytics', action: '/admin/contracts/analytics', icon: 'bar-chart' }
        ]
      },
      'sponsorship-tracking': {
        title: 'Sponsorship Performance Tracking',
        description: 'Monitor sponsorship ROI and deliverable completion with real-time analytics.',
        tips: [
          'Track deliverable completion rates',
          'Monitor engagement metrics',
          'Set up automated progress reports',
          'Use performance data for renewals'
        ],
        relatedFeatures: ['ROI Analytics', 'Deliverable Tracking', 'Performance Reports'],
        quickActions: [
          { label: 'View ROI Dashboard', action: '/admin/sponsorships/analytics', icon: 'trending-up' },
          { label: 'Generate Report', action: '/admin/sponsorships/reports', icon: 'file-text' }
        ]
      },
      'team-management': {
        title: 'Advanced Team Management',
        description: 'Organize and manage your team with role-based permissions and performance tracking.',
        tips: [
          'Set up role-based access controls',
          'Track individual performance metrics',
          'Use team analytics for better decisions',
          'Enable automated onboarding workflows'
        ],
        relatedFeatures: ['Role Management', 'Performance Analytics', 'Onboarding'],
        quickActions: [
          { label: 'Add Team Member', action: '/admin/team/add', icon: 'user-plus' },
          { label: 'View Analytics', action: '/admin/team/analytics', icon: 'bar-chart' }
        ]
      },
      'financial-analytics': {
        title: 'Financial Intelligence',
        description: 'Get AI-powered insights into your financial performance and cash flow patterns.',
        tips: [
          'Monitor cash flow trends',
          'Set up automated alerts for budget limits',
          'Use predictive analytics for planning',
          'Track ROI across all activities'
        ],
        relatedFeatures: ['Cash Flow Forecast', 'Budget Alerts', 'ROI Tracking'],
        quickActions: [
          { label: 'View Forecast', action: '/admin/analytics/forecast', icon: 'trending-up' },
          { label: 'Set Budget Alert', action: '/admin/analytics/alerts', icon: 'bell' }
        ]
      },
      'member-goals': {
        title: 'Goal Achievement System',
        description: 'Track and achieve your personal and team goals with AI-powered recommendations.',
        tips: [
          'Break large goals into smaller milestones',
          'Submit proof regularly for faster approval',
          'Use goal templates for common objectives',
          'Track progress with visual indicators'
        ],
        relatedFeatures: ['Goal Templates', 'Progress Tracking', 'Achievement Badges'],
        quickActions: [
          { label: 'View My Progress', action: '/member/my-goals', icon: 'target' },
          { label: 'Submit Proof', action: '/member/my-goals/submit', icon: 'upload' }
        ]
      },
      'member-payments': {
        title: 'Payment & Earnings Hub',
        description: 'Track your earnings, request payouts, and manage your financial information.',
        tips: [
          'Set up instant payout preferences',
          'Track earnings across all sources',
          'Monitor goal-based bonuses',
          'Keep payment methods updated'
        ],
        relatedFeatures: ['Instant Payouts', 'Earnings Analytics', 'Tax Documents'],
        quickActions: [
          { label: 'Request Payout', action: '/member/payouts/request', icon: 'credit-card' },
          { label: 'View Earnings', action: '/member/payments/earnings', icon: 'dollar-sign' }
        ]
      }
    };

    // Default insight for unknown contexts
    const defaultInsight: AIInsight = {
      title: 'AI Assistant',
      description: 'Get contextual help and smart suggestions for this feature.',
      tips: [
        'Hover over elements to get specific help',
        'Use keyboard shortcuts for faster navigation',
        'Check the help center for detailed guides',
        'Contact support for additional assistance'
      ],
      relatedFeatures: ['Help Center', 'Keyboard Shortcuts', 'Support'],
      quickActions: [
        { label: 'Help Center', action: '/help', icon: 'help-circle' },
        { label: 'Contact Support', action: '/support', icon: 'message-circle' }
      ]
    };

    return insights[context] || defaultInsight;
  };

  const loadInsight = async () => {
    if (insight) return; // Already loaded
    
    setIsLoading(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const aiInsight = generateAIInsight(context, userRole, feature, data);
    setInsight(aiInsight);
    setIsLoading(false);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      loadInsight();
    }
  };

  const sizeClasses = {
    sm: 'max-w-xs',
    md: 'max-w-sm',
    lg: 'max-w-md'
  };

  const TooltipIcon = () => (
    <div className="relative inline-flex items-center justify-center w-4 h-4 ml-2 cursor-help">
      <HelpCircle className="w-4 h-4 text-blue-400/60 hover:text-blue-400 transition-colors" />
      <Sparkles className="absolute w-2 h-2 text-blue-600 animate-pulse" style={{ top: '-2px', right: '-2px' }} />
    </div>
  );

  const TooltipBody = () => (
    <div 
      ref={tooltipRef}
      className={cn(
        "bg-gray-900/98 backdrop-blur-xl border border-blue-600/30 rounded-lg shadow-2xl overflow-hidden",
        "transform transition-all duration-200",
        sizeClasses[size]
      )}
      style={trigger === 'click' ? {
        position: 'fixed',
        top: `${smartPosition.top}px`,
        left: `${smartPosition.left}px`,
        zIndex: 10000,
        maxHeight: '80vh',
        overflowY: 'auto'
      } : {}}
    >
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-red-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
              <p className="text-xs text-blue-500">Intelligent Help System</p>
            </div>
          </div>
          {trigger === 'click' && (
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/40 hover:text-white/60 transition-colors p-1 hover:bg-white/10 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      <div className="p-4">
        {isLoading ? (
          <div className="flex items-center space-x-3 py-8">
            <div className="animate-spin w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full" />
            <span className="text-sm text-blue-500">Analyzing context and generating insights...</span>
          </div>
        ) : insight ? (
          <div className="space-y-4">
            {/* Main Title & Description */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Info className="w-4 h-4 text-blue-400" />
                <h4 className="text-base font-semibold text-white">{insight.title}</h4>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {insight.description}
              </p>
            </div>

            {/* Tips Section */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-blue-500/20 rounded flex items-center justify-center">
                  <Lightbulb className="w-3 h-3 text-blue-400" />
                </div>
                <h4 className="text-sm font-medium text-blue-400">Smart Tips</h4>
              </div>
              <ul className="space-y-2">
                {insight.tips.slice(0, isExpanded ? insight.tips.length : 3).map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              
              {insight.tips.length > 3 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center space-x-1 text-sm text-blue-400 hover:text-blue-300 transition-colors mt-2"
                >
                  <span>{isExpanded ? 'Show less' : `Show ${insight.tips.length - 3} more tips`}</span>
                  <ChevronRight className={cn("w-4 h-4 transition-transform", isExpanded && "rotate-90")} />
                </button>
              )}
            </div>

            {/* Quick Actions */}
            {insight.quickActions && insight.quickActions.length > 0 && (
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-green-500/20 rounded flex items-center justify-center">
                    <Zap className="w-3 h-3 text-green-400" />
                  </div>
                  <h4 className="text-sm font-medium text-green-400">Quick Actions</h4>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {insight.quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        window.location.href = action.action;
                      }}
                      className="flex items-center space-x-2 w-full text-left px-3 py-2 bg-green-500/10 border border-green-500/20 rounded hover:bg-green-500/20 transition-all text-sm text-gray-300 hover:text-white group"
                    >
                      <ChevronRight className="w-4 h-4 text-green-400 group-hover:translate-x-1 transition-transform" />
                      <span>{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Related Features */}
            {insight.relatedFeatures && insight.relatedFeatures.length > 0 && isExpanded && (
              <div className="bg-blue-700/10 border border-blue-600/20 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-blue-700/20 rounded flex items-center justify-center">
                    <Star className="w-3 h-3 text-blue-600" />
                  </div>
                  <h4 className="text-sm font-medium text-blue-600">Related Features</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {insight.relatedFeatures.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-700/20 text-blue-500 text-xs rounded-full border border-blue-600/30"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );

  if (trigger === 'click') {
    return (
      <div ref={triggerRef} className={cn("relative inline-block", className)}>
        <div className="flex items-center">
          {children}
          <button
            onClick={() => handleOpenChange(!isOpen)}
            className="focus:outline-none"
          >
            <TooltipIcon />
          </button>
        </div>
        
        {isOpen && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 z-[9999]" 
              onClick={() => setIsOpen(false)}
            />
            {/* Tooltip positioned absolutely */}
            <TooltipBody />
          </>
        )}
      </div>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip open={isOpen} onOpenChange={handleOpenChange}>
        <TooltipTrigger asChild>
          <div className={cn("flex items-center", className)}>
            {children}
            <TooltipIcon />
          </div>
        </TooltipTrigger>
        <TooltipContent
          side={actualPosition}
          className="p-0 bg-transparent border-none shadow-none"
          sideOffset={8}
        >
          <TooltipBody />
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default AITooltip;