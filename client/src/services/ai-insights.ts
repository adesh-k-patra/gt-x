import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Users, 
  DollarSign, 
  Clock, 
  Award, 
  AlertTriangle,
  CheckCircle,
  Activity,
  Calendar,
  Star,
  Zap,
  Brain,
  Lightbulb
} from "lucide-react";

export interface AIInsight {
  id: string;
  title: string;
  type: "insight" | "prediction" | "recommendation" | "alert" | "opportunity";
  priority: "high" | "medium" | "low";
  summary: string;
  confidence: number; // 0-1
  impact: "revenue" | "performance" | "team" | "efficiency" | "risk";
  metrics?: {
    label: string;
    value: string | number;
    trend?: number;
    unit?: string;
  }[];
  chart?: {
    date: string;
    value: number;
  }[];
  details?: {
    icon: any;
    title: string;
    description: string;
  }[];
  actionRequired: boolean;
  actionLabel?: string;
  actionUrl?: string;
  expiresAt?: Date;
  createdAt: Date;
}

export class AIInsightsService {
  // Generate personalized insights for admin dashboard
  static generateAdminInsights(): AIInsight[] {
    const now = new Date();
    
    return [
      {
        id: "revenue-prediction",
        title: "Revenue Forecast Update",
        type: "prediction",
        priority: "high",
        summary: "Based on current team performance and market trends, revenue is projected to increase by 15% next quarter.",
        confidence: 0.87,
        impact: "revenue",
        metrics: [
          { label: "Projected Q2 Revenue", value: "$327,500", trend: 15 },
          { label: "Confidence Score", value: "87%", unit: "accuracy" },
          { label: "Key Driver", value: "Tournament Wins" }
        ],
        chart: Array.from({ length: 12 }, (_, i) => ({
          date: new Date(now.getFullYear(), now.getMonth() - 11 + i, 1).toISOString().split('T')[0],
          value: 250000 + Math.random() * 50000 + (i * 5000)
        })),
        details: [
          {
            icon: TrendingUp,
            title: "Tournament Performance",
            description: "Team Alpha's recent wins contributing +$45,000"
          },
          {
            icon: Users,
            title: "New Member Revenue",
            description: "12 new recruits adding $28,000/month"
          },
          {
            icon: Award,
            title: "Sponsorship Growth",
            description: "3 new sponsors secured for Q2"
          }
        ],
        actionRequired: false,
        actionLabel: "View Full Forecast",
        actionUrl: "/admin/reports",
        createdAt: now
      },
      {
        id: "team-performance-alert",
        title: "Team Performance Alert",
        type: "alert",
        priority: "high",
        summary: "3 team members showing declining performance metrics. Immediate intervention recommended.",
        confidence: 0.92,
        impact: "performance",
        metrics: [
          { label: "Affected Members", value: 3 },
          { label: "Avg Performance Drop", value: "-18%", trend: -18 },
          { label: "Risk Level", value: "High" }
        ],
        details: [
          {
            icon: AlertTriangle,
            title: "Alex Chen - Streaming Hours",
            description: "Down 35% from baseline, missing weekly targets"
          },
          {
            icon: Activity,
            title: "Sarah Kim - Content Output",
            description: "Content creation reduced by 40%, engagement dropping"
          },
          {
            icon: Target,
            title: "Mike Johnson - Tournament Performance",
            description: "K/D ratio decreased from 1.8 to 1.2"
          }
        ],
        actionRequired: true,
        actionLabel: "Review Team Performance",
        actionUrl: "/admin/team",
        createdAt: now
      },
      {
        id: "cost-optimization",
        title: "Cost Optimization Opportunity",
        type: "opportunity",
        priority: "medium",
        summary: "AI analysis identifies $15,600 in potential monthly savings through resource optimization.",
        confidence: 0.79,
        impact: "efficiency",
        metrics: [
          { label: "Potential Savings", value: "$15,600", unit: "/month" },
          { label: "ROI Timeline", value: "2 months" },
          { label: "Risk Factor", value: "Low" }
        ],
        details: [
          {
            icon: DollarSign,
            title: "Tournament Entry Optimization",
            description: "Focus on high-ROI tournaments only: +$8,200/month"
          },
          {
            icon: Clock,
            title: "Schedule Efficiency",
            description: "Optimize practice schedules: +$4,400 in productivity"
          },
          {
            icon: Zap,
            title: "Tool Consolidation",
            description: "Merge 3 overlapping services: +$3,000/month"
          }
        ],
        actionRequired: false,
        actionLabel: "Explore Opportunities",
        actionUrl: "/admin/reports",
        createdAt: now
      },
      {
        id: "talent-recommendation",
        title: "Rising Star Identified",
        type: "recommendation",
        priority: "medium",
        summary: "Emily Rodriguez shows exceptional growth potential. Consider fast-track development program.",
        confidence: 0.85,
        impact: "team",
        metrics: [
          { label: "Performance Score", value: "A+", trend: 28 },
          { label: "Growth Rate", value: "+45%", unit: "monthly" },
          { label: "Team Impact", value: "High" }
        ],
        chart: Array.from({ length: 6 }, (_, i) => ({
          date: new Date(now.getFullYear(), now.getMonth() - 5 + i, 1).toISOString().split('T')[0],
          value: 60 + (i * 7) + Math.random() * 5
        })),
        details: [
          {
            icon: Star,
            title: "Tournament Performance",
            description: "Won 8 out of 10 recent matches, MVP in 6"
          },
          {
            icon: Users,
            title: "Team Collaboration",
            description: "Mentoring 3 junior members successfully"
          },
          {
            icon: Brain,
            title: "Strategic Thinking",
            description: "Innovative tactics adopted team-wide"
          }
        ],
        actionRequired: false,
        actionLabel: "View Profile",
        actionUrl: "/admin/team/emily-rodriguez",
        createdAt: now
      },
      {
        id: "attendance-insight",
        title: "Attendance Pattern Analysis",
        type: "insight",
        priority: "low",
        summary: "Team attendance peaks on Wednesdays and Fridays. Consider scheduling important activities accordingly.",
        confidence: 0.91,
        impact: "efficiency",
        metrics: [
          { label: "Peak Attendance", value: "96%", unit: "Wed/Fri" },
          { label: "Low Attendance", value: "78%", unit: "Monday" },
          { label: "Pattern Confidence", value: "91%" }
        ],
        chart: Array.from({ length: 7 }, (_, i) => ({
          date: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
          value: [78, 85, 96, 88, 96, 82, 75][i]
        })),
        details: [
          {
            icon: Calendar,
            title: "Optimal Meeting Days",
            description: "Schedule team meetings on Wed/Fri for max attendance"
          },
          {
            icon: Clock,
            title: "Peak Hours",
            description: "2 PM - 6 PM shows highest engagement"
          },
          {
            icon: Lightbulb,
            title: "Remote Work Impact",
            description: "Monday WFH policy affecting attendance"
          }
        ],
        actionRequired: false,
        actionLabel: "View Full Analysis",
        actionUrl: "/admin/attendance",
        createdAt: now
      }
    ];
  }

  // Generate personalized insights for member dashboard
  static generateMemberInsights(userId: string): AIInsight[] {
    const now = new Date();
    
    return [
      {
        id: "performance-insight",
        title: "Your Performance Trending Up",
        type: "insight",
        priority: "high",
        summary: "Your performance has improved by 23% this month. You're on track to achieve your quarterly bonus!",
        confidence: 0.88,
        impact: "performance",
        metrics: [
          { label: "Performance Score", value: "92/100", trend: 23 },
          { label: "Team Ranking", value: "#3", trend: 2 },
          { label: "Bonus Progress", value: "87%" }
        ],
        chart: Array.from({ length: 30 }, (_, i) => ({
          date: new Date(now.getFullYear(), now.getMonth(), now.getDate() - 29 + i).toISOString().split('T')[0],
          value: 70 + Math.random() * 10 + (i * 0.7)
        })),
        details: [
          {
            icon: CheckCircle,
            title: "Goal Completion Rate",
            description: "12 out of 14 goals completed this month"
          },
          {
            icon: TrendingUp,
            title: "Skill Improvement",
            description: "K/D ratio improved from 1.5 to 1.9"
          },
          {
            icon: Award,
            title: "Recognition",
            description: "Earned 'Player of the Week' twice"
          }
        ],
        actionRequired: false,
        actionLabel: "View Full Report",
        actionUrl: "/member/activity",
        createdAt: now
      },
      {
        id: "earnings-prediction",
        title: "Earnings Forecast",
        type: "prediction",
        priority: "medium",
        summary: "Based on your current performance, you're projected to earn $4,850 next month.",
        confidence: 0.82,
        impact: "revenue",
        metrics: [
          { label: "Projected Earnings", value: "$4,850", trend: 18 },
          { label: "Base + Bonus", value: "$3,200 + $1,650" },
          { label: "Confidence", value: "82%" }
        ],
        chart: Array.from({ length: 6 }, (_, i) => ({
          date: new Date(now.getFullYear(), now.getMonth() - 5 + i, 1).toISOString().split('T')[0],
          value: 3200 + Math.random() * 800 + (i * 200)
        })),
        actionRequired: false,
        actionLabel: "View Earnings Details",
        actionUrl: "/member/payouts",
        createdAt: now
      },
      {
        id: "goal-recommendation",
        title: "New Goal Opportunity",
        type: "recommendation",
        priority: "medium",
        summary: "Based on your skills, you're perfectly suited for the 'Content Creation Marathon' goal worth $800.",
        confidence: 0.76,
        impact: "performance",
        metrics: [
          { label: "Goal Value", value: "$800" },
          { label: "Success Probability", value: "89%" },
          { label: "Time Required", value: "2 weeks" }
        ],
        details: [
          {
            icon: Target,
            title: "Skills Match",
            description: "Your content creation skills are top 10%"
          },
          {
            icon: Clock,
            title: "Time Commitment",
            description: "Requires 4 hours/day for 2 weeks"
          },
          {
            icon: DollarSign,
            title: "ROI Analysis",
            description: "High return for time invested"
          }
        ],
        actionRequired: true,
        actionLabel: "Accept Goal",
        actionUrl: "/member/goals",
        createdAt: now
      },
      {
        id: "attendance-alert",
        title: "Attendance Reminder",
        type: "alert",
        priority: "low",
        summary: "You haven't checked in for 2 days. Remember to log your attendance for accurate payroll.",
        confidence: 1.0,
        impact: "efficiency",
        metrics: [
          { label: "Missed Check-ins", value: 2 },
          { label: "This Month", value: "94%", trend: -2 },
          { label: "Required", value: "95%" }
        ],
        actionRequired: true,
        actionLabel: "Check In Now",
        actionUrl: "/member/attendance",
        createdAt: now
      },
      {
        id: "skill-opportunity",
        title: "Skill Development Opportunity",
        type: "opportunity",
        priority: "low",
        summary: "Learn 'Advanced Streaming Techniques' to unlock higher-paying content creation goals.",
        confidence: 0.71,
        impact: "performance",
        metrics: [
          { label: "Potential Increase", value: "+$600/month" },
          { label: "Learning Time", value: "1 week" },
          { label: "Difficulty", value: "Medium" }
        ],
        details: [
          {
            icon: Brain,
            title: "Course Available",
            description: "Free course in team resources"
          },
          {
            icon: Users,
            title: "Peer Support",
            description: "3 teammates can mentor you"
          },
          {
            icon: Award,
            title: "Certification",
            description: "Earn 'Streaming Pro' badge"
          }
        ],
        actionRequired: false,
        actionLabel: "Start Learning",
        actionUrl: "/member/profile",
        createdAt: now
      }
    ];
  }

  // Get insights based on user role and context
  static getInsights(userRole: "admin" | "member", userId?: string): AIInsight[] {
    if (userRole === "admin") {
      return this.generateAdminInsights();
    } else {
      return this.generateMemberInsights(userId || "default");
    }
  }

  // Filter insights by type
  static filterByType(insights: AIInsight[], type: AIInsight["type"]): AIInsight[] {
    return insights.filter(insight => insight.type === type);
  }

  // Filter insights by priority
  static filterByPriority(insights: AIInsight[], priority: AIInsight["priority"]): AIInsight[] {
    return insights.filter(insight => insight.priority === priority);
  }

  // Filter insights by impact area
  static filterByImpact(insights: AIInsight[], impact: AIInsight["impact"]): AIInsight[] {
    return insights.filter(insight => insight.impact === impact);
  }

  // Sort insights by confidence
  static sortByConfidence(insights: AIInsight[], descending: boolean = true): AIInsight[] {
    return [...insights].sort((a, b) => 
      descending ? b.confidence - a.confidence : a.confidence - b.confidence
    );
  }

  // Get action required insights
  static getActionRequired(insights: AIInsight[]): AIInsight[] {
    return insights.filter(insight => insight.actionRequired);
  }
}