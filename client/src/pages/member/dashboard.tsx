import { useState, useEffect } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AIInsightWidget, AIPredictionWidget, AIRecommendationWidget, AIAlertWidget, AIOpportunityWidget } from "@/components/dashboard/ai-widget";
import { AIInsightsService } from "@/services/ai-insights";
import AITooltip from "@/components/ui/ai-tooltip";
import { useLocation, Link } from "wouter";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import { 
  Clock, 
  DollarSign, 
  Calendar, 
  Target, 
  Crown,
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle,
  Award,
  Zap,
  Activity,
  Star,
  Gamepad2,
  Trophy,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Download,
  PlayCircle,
  PauseCircle,
  UserCheck,
  Wallet,
  FileText,
  MessageSquare,
  Settings,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  Sparkles,
  RefreshCw
} from "lucide-react";

// Component: Member Stats Cards
function MemberStatsCards({ stats }: { stats: any }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
      {Object.entries(stats).map(([key, stat]: [string, any]) => (
        <Card key={key} className="bg-gray-800 border-gray-700">
          <CardContent className="p-4 md:p-6">
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">{stat.label}</p>
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              {stat.change && (
                <p className={`text-sm ${stat.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.change > 0 ? '+' : ''}{stat.change}%
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Component: Check In/Out Card
function CheckInOutCard({ checkedIn, lastCheckIn }: { checkedIn: boolean; lastCheckIn: string }) {
  const [isCheckedIn, setIsCheckedIn] = useState(checkedIn);
  
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-white">Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">Status</p>
            <Badge className={isCheckedIn ? 'bg-green-500' : 'bg-gray-600'}>
              {isCheckedIn ? 'Checked In' : 'Checked Out'}
            </Badge>
            <p className="text-xs text-gray-500 mt-2">Last: {lastCheckIn}</p>
          </div>
          <Button
            onClick={() => setIsCheckedIn(!isCheckedIn)}
            className={isCheckedIn ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}
          >
            {isCheckedIn ? 'Check Out' : 'Check In'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Component: Recent Payments
function RecentPayments({ payments }: { payments: any[] }) {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg font-semibold text-white">Recent Payments</CardTitle>
          <Link href="/member/payments">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              View All
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {payments.map((payment) => (
            <div key={payment.id} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <div>
                <p className="font-medium text-white">{payment.description}</p>
                <p className="text-sm text-gray-400">{payment.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-green-400">+${payment.amount}</p>
                <Badge className="bg-green-900 text-green-400" variant="secondary">
                  {payment.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Component: Activity Summary
function ActivitySummary() {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-white">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-white text-sm">Goal completed: Win 10 matches</p>
              <p className="text-gray-400 text-xs">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-white text-sm">Contract offer received from Team Alpha</p>
              <p className="text-gray-400 text-xs">5 hours ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
            <div className="flex-1">
              <p className="text-white text-sm">Sponsorship milestone reached</p>
              <p className="text-gray-400 text-xs">1 day ago</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Component: Quick Actions
function QuickActions() {
  const [, setLocation] = useLocation();
  
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-white">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 text-sm"
            onClick={() => setLocation('/member/payout-requests')}
          >
            Request Payout
          </Button>
          <Button
            variant="outline"
            className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 text-sm"
            onClick={() => setLocation('/member/goals')}
          >
            View Goals
          </Button>
          <Button
            variant="outline"
            className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 text-sm"
            onClick={() => setLocation('/member/invoices')}
          >
            Create Invoice
          </Button>
          <Button
            variant="outline"
            className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 text-sm"
            onClick={() => setLocation('/member/activity-log')}
          >
            Activity Log
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Component: Upcoming Payments
function UpcomingPayments({ payments }: { payments: any[] }) {
  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-white">Upcoming Payments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {payments.map((payment) => (
            <div key={payment.id} className="p-3 bg-gray-700 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-white">{payment.description}</p>
                  <p className="text-xs text-gray-400">{payment.date}</p>
                </div>
                <p className="text-sm font-semibold text-green-400">${payment.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function MemberDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  const [, navigate] = useLocation();

  // Mock user data - in production this would come from API
  const userData = {
    profile: {
      realName: "Alex Chen",
      gamerName: "AcePilot",
      profileTitle: "Pro Player - Team GT",
      gtId: "GT-2024-001",
      activeDays: 142
    },
    stats: {
      attendanceRate: 98
    },
    checkedIn: false,
    lastCheckIn: "09:00 AM",
    recentPayments: [],
    upcomingPayments: []
  };

  useEffect(() => {
    // Load AI insights for member
    const insights = AIInsightsService.getInsights("member", "current-user");
    setAiInsights(insights);
  }, []);

  // Enhanced member dashboard data with multi-color theme
  const memberMetrics = [
    {
      title: "Monthly Earnings",
      value: "$3,200",
      change: "+15.2%",
      changeType: "positive",
      icon: DollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      description: "Current month income"
    },
    {
      title: "Goals Progress",
      value: "87%",
      change: "+12%",
      changeType: "positive",
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
      borderColor: "border-blue-600/30",
      description: "Active goals completion"
    },
    {
      title: "Performance Score",
      value: "A+",
      change: "Top 5%",
      changeType: "positive",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      description: "Overall team ranking"
    },
    {
      title: "Hours This Month",
      value: "164",
      change: "+8 hrs",
      changeType: "positive",
      icon: Clock,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      description: "Time tracked this period"
    },
    {
      title: "Tournament Wins",
      value: "12",
      change: "+3 this week",
      changeType: "positive",
      icon: Award,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      description: "Competitive victories"
    },
    {
      title: "Team Rank",
      value: "#3",
      change: "↑2 positions",
      changeType: "positive",
      icon: Star,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      description: "Current team standing"
    }
  ];

  // Performance trend data
  const performanceData = [
    { week: "W1", earnings: 720, goals: 78, hours: 38 },
    { week: "W2", earnings: 850, goals: 82, hours: 42 },
    { week: "W3", earnings: 920, goals: 85, hours: 40 },
    { week: "W4", earnings: 780, goals: 90, hours: 44 },
    { week: "W5", earnings: 950, goals: 87, hours: 41 },
    { week: "W6", earnings: 1100, goals: 94, hours: 45 }
  ];

  // Gaming activity data
  const activityData = [
    { game: "Valorant", hours: 45, performance: 92 },
    { game: "CS2", hours: 32, performance: 88 },
    { game: "Streaming", hours: 28, performance: 85 },
    { game: "Content Creation", hours: 24, performance: 90 },
    { game: "Practice", hours: 20, performance: 95 }
  ];

  // Goals distribution pie chart
  const goalsData = [
    { name: "Completed", value: 65, fill: "#10B981" },
    { name: "In Progress", value: 25, fill: "#8B5CF6" },
    { name: "Pending", value: 10, fill: "#F59E0B" }
  ];

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      type: "goal_completed",
      title: "Stream 40 Hours",
      description: "Monthly streaming goal achieved",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "text-green-400",
      reward: "$500"
    },
    {
      id: 2,
      type: "tournament_win",
      title: "Valorant Championship",
      description: "Team victory in regional finals",
      time: "1 day ago",
      icon: Trophy,
      color: "text-yellow-400",
      reward: "$1,200"
    },
    {
      id: 3,
      type: "payment_received",
      title: "Monthly Salary",
      description: "Base salary payment processed",
      time: "3 days ago",
      icon: DollarSign,
      color: "text-emerald-400",
      reward: "$3,200"
    },
    {
      id: 4,
      type: "goal_assigned",
      title: "New Performance Target",
      description: "Q1 KDA improvement goal assigned",
      time: "1 week ago",
      icon: Target,
      color: "text-blue-600",
      reward: "$800"
    }
  ];

  // Quick actions for members
  const quickActions = [
    {
      title: "Check In/Out",
      description: "Track your attendance",
      icon: isCheckedIn ? PauseCircle : PlayCircle,
      color: isCheckedIn ? "bg-red-500/10 text-red-400 border-red-500/30" : "bg-green-500/10 text-green-400 border-green-500/30",
      action: () => setIsCheckedIn(!isCheckedIn)
    },
    {
      title: "Submit Invoice",
      description: "Create payment request",
      icon: FileText,
      color: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      href: "/member/invoices"
    },
    {
      title: "View Goals",
      description: "Check assigned objectives",
      icon: Target,
      color: "bg-blue-600/10 text-blue-600 border-blue-600/30",
      href: "/member/goals"
    },
    {
      title: "Update Profile",
      description: "Edit gaming profile",
      icon: Settings,
      color: "bg-orange-500/10 text-orange-400 border-orange-500/30",
      href: "/member/profile"
    }
  ];

  return (
    <MemberLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <AITooltip 
              context="dashboard-overview" 
              userRole="member"
              feature="dashboard"
              trigger="hover"
              size="lg"
            >
              <h1 className="text-4xl font-bold text-white mb-2">
                Welcome back, <span className="text-primary-blue">{userData.profile.gamerName}</span>
              </h1>
            </AITooltip>
            <p className="text-secondary">
              {userData.profile.profileTitle} • GT ID: {userData.profile.gtId}
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary-green rounded-full animate-glow"></div>
              <span className="text-secondary text-sm">Active {userData.profile.activeDays} days</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <MemberStatsCards stats={userData.stats} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Check-in/Check-out */}
            <CheckInOutCard 
              checkedIn={userData.checkedIn}
              lastCheckIn={userData.lastCheckIn}
            />
            
            {/* Recent Payments */}
            <RecentPayments payments={userData.recentPayments} />
            
            {/* Activity Summary */}
            <ActivitySummary />
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <QuickActions />
            
            {/* Upcoming Payments */}
            <UpcomingPayments payments={userData.upcomingPayments} />
            
            {/* Profile Card */}
            <div className="card-glass">
              <div className="relative h-24 rounded-t-xl overflow-hidden mb-4">
                <div className="absolute inset-0 gradient-primary opacity-80"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="w-16 h-16 bg-accent-purple rounded-full flex items-center justify-center border-4 border-white/20">
                    <span className="text-white font-bold">AC</span>
                  </div>
                </div>
              </div>
              
              <div className="px-4 pb-4">
                <h3 className="text-white font-semibold">{userData.profile.realName}</h3>
                <p className="text-primary-blue text-sm">{userData.profile.gamerName}</p>
                <p className="text-secondary text-sm">{userData.profile.profileTitle}</p>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary">GT ID</span>
                    <span className="text-primary-blue font-mono">{userData.profile.gtId}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary">Active Days</span>
                    <span className="text-secondary-green">{userData.profile.activeDays}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-secondary">Attendance</span>
                    <span className="text-secondary-green">{userData.stats.attendanceRate}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Sparkles className="w-6 h-6 mr-2 text-purple-400" />
              Personalized Insights
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              onClick={() => setAiInsights(AIInsightsService.getInsights("member", "current-user"))}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* High Priority Insights */}
            {aiInsights
              .filter(insight => insight.priority === "high")
              .slice(0, 2)
              .map((insight) => {
                const WidgetComponent = 
                  insight.type === "alert" ? AIAlertWidget :
                  insight.type === "prediction" ? AIPredictionWidget :
                  insight.type === "recommendation" ? AIRecommendationWidget :
                  insight.type === "opportunity" ? AIOpportunityWidget :
                  AIInsightWidget;
                
                return (
                  <WidgetComponent
                    key={insight.id}
                    title={insight.title}
                    priority={insight.priority}
                    data={{
                      summary: insight.summary,
                      metrics: insight.metrics,
                      chart: insight.chart,
                      details: insight.details
                    }}
                    onAction={() => navigate(insight.actionUrl || "/member/dashboard")}
                    actionLabel={insight.actionLabel}
                  />
                );
              })}
            
            {/* Medium Priority Insights */}
            {aiInsights
              .filter(insight => insight.priority === "medium")
              .slice(0, 2)
              .map((insight) => {
                const WidgetComponent = 
                  insight.type === "alert" ? AIAlertWidget :
                  insight.type === "prediction" ? AIPredictionWidget :
                  insight.type === "recommendation" ? AIRecommendationWidget :
                  insight.type === "opportunity" ? AIOpportunityWidget :
                  AIInsightWidget;
                
                return (
                  <WidgetComponent
                    key={insight.id}
                    title={insight.title}
                    priority={insight.priority}
                    data={{
                      summary: insight.summary,
                      metrics: insight.metrics,
                      chart: insight.chart,
                      details: insight.details
                    }}
                    onAction={() => navigate(insight.actionUrl || "/member/dashboard")}
                    actionLabel={insight.actionLabel}
                  />
                );
              })}
            
            {/* Low Priority Insights */}
            {aiInsights
              .filter(insight => insight.priority === "low")
              .slice(0, 2)
              .map((insight) => {
                const WidgetComponent = 
                  insight.type === "alert" ? AIAlertWidget :
                  insight.type === "prediction" ? AIPredictionWidget :
                  insight.type === "recommendation" ? AIRecommendationWidget :
                  insight.type === "opportunity" ? AIOpportunityWidget :
                  AIInsightWidget;
                
                return (
                  <WidgetComponent
                    key={insight.id}
                    title={insight.title}
                    priority={insight.priority}
                    data={{
                      summary: insight.summary,
                      metrics: insight.metrics,
                      chart: insight.chart,
                      details: insight.details
                    }}
                    onAction={() => navigate(insight.actionUrl || "/member/dashboard")}
                    actionLabel={insight.actionLabel}
                  />
                );
              })}
          </div>
        </div>

        {/* Bottom Section - Goals & Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card-glass">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-accent-pink/20 rounded-lg flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-accent-pink" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Monthly Goals</h3>
                <p className="text-secondary text-sm">Track your progress</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white">Training Hours</span>
                  <span className="text-secondary-green">160/180</span>
                </div>
                <div className="w-full bg-secondary/30 rounded-full h-2">
                  <div className="bg-secondary-green h-2 rounded-full" style={{ width: '88.9%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white">Content Creation</span>
                  <span className="text-accent-pink">12/15</span>
                </div>
                <div className="w-full bg-secondary/30 rounded-full h-2">
                  <div className="bg-accent-pink h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card-glass">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-primary-blue/20 rounded-lg flex items-center justify-center mr-4">
                <Calendar className="w-6 h-6 text-primary-blue" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">This Week</h3>
                <p className="text-secondary text-sm">Upcoming schedule</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 glass rounded-lg">
                <div>
                  <p className="text-white font-medium">Team Practice</p>
                  <p className="text-secondary text-sm">Today, 2:00 PM</p>
                </div>
                <div className="w-3 h-3 bg-secondary-green rounded-full"></div>
              </div>
              
              <div className="flex items-center justify-between p-3 glass rounded-lg">
                <div>
                  <p className="text-white font-medium">Content Recording</p>
                  <p className="text-secondary text-sm">Tomorrow, 10:00 AM</p>
                </div>
                <div className="w-3 h-3 bg-accent-pink rounded-full"></div>
              </div>
              
              <div className="flex items-center justify-between p-3 glass rounded-lg">
                <div>
                  <p className="text-white font-medium">Tournament</p>
                  <p className="text-secondary text-sm">Friday, 7:00 PM</p>
                </div>
                <div className="w-3 h-3 bg-accent-purple rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}