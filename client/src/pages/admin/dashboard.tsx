import { useState, useEffect } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AIInsightWidget, AIPredictionWidget, AIRecommendationWidget, AIAlertWidget, AIOpportunityWidget } from "@/components/dashboard/ai-widget";
import { AIInsightsService } from "@/services/ai-insights";
import { PayoutWidget } from "@/components/dashboard/payout-widget";
import PaymentWidget from "@/components/widgets/payment-widget";
import AITooltip from "@/components/ui/ai-tooltip";
import { useLocation } from "wouter";
import { useOnboarding } from "@/hooks/use-onboarding";
import { WelcomeModal } from "@/components/onboarding/welcome-modal";
import { SetupWizard } from "@/components/onboarding/setup-wizard";
import { ProgressTracker } from "@/components/onboarding/progress-tracker";
import { InteractiveTour } from "@/components/onboarding/interactive-tour";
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
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Target,
  Award,
  Zap,
  Activity,
  Eye,
  MessageSquare,
  Download,
  Filter,
  Crown,
  Shield,
  Gamepad2,
  Star,
  BarChart3,
  PieChart as PieChartIcon,
  Globe,
  Wallet,
  CreditCard,
  FileText,
  UserPlus,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Bell,
  Brain,
  RefreshCw
} from "lucide-react";

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("30d");
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  const [, navigate] = useLocation();
  const [showSetupWizard, setShowSetupWizard] = useState(false);
  const [currentTourStep, setCurrentTourStep] = useState(0);
  
  const onboarding = useOnboarding();

  useEffect(() => {
    // Load AI insights for admin
    const insights = AIInsightsService.getInsights("admin");
    setAiInsights(insights);
  }, []);

  // Enhanced dashboard data with multi-color theme
  const keyMetrics = [
    {
      title: "Total Revenue",
      value: "$284,792",
      change: "+8.2%",
      changeType: "positive",
      icon: DollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      description: "Monthly revenue growth"
    },
    {
      title: "Active Members",
      value: "247",
      change: "+12.5%",
      changeType: "positive",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      description: "Team size expansion"
    },
    {
      title: "Goals Completion",
      value: "89%",
      change: "+5.3%",
      changeType: "positive",
      icon: Target,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
      borderColor: "border-blue-600/30",
      description: "Average goal completion rate"
    },
    {
      title: "Payroll Budget",
      value: "$124,500",
      change: "-2.1%",
      changeType: "negative",
      icon: CreditCard,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      description: "Monthly payroll optimization"
    },
    {
      title: "Tournament Wins",
      value: "34",
      change: "+28%",
      changeType: "positive",
      icon: Award,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      description: "Team performance victories"
    },
    {
      title: "Attendance Rate",
      value: "94.5%",
      change: "+1.2%",
      changeType: "positive",
      icon: Clock,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      description: "Team attendance tracking"
    }
  ];

  // Revenue trend data for line chart
  const revenueData = [
    { month: "Jan", revenue: 185000, payroll: 98000, profit: 87000 },
    { month: "Feb", revenue: 201000, payroll: 102000, profit: 99000 },
    { month: "Mar", revenue: 224000, payroll: 105000, profit: 119000 },
    { month: "Apr", revenue: 245000, payroll: 110000, profit: 135000 },
    { month: "May", revenue: 267000, payroll: 115000, profit: 152000 },
    { month: "Jun", revenue: 285000, payroll: 124500, profit: 160500 }
  ];

  // Team performance data for area chart
  const performanceData = [
    { week: "W1", goals: 85, attendance: 92, satisfaction: 88 },
    { week: "W2", goals: 87, attendance: 94, satisfaction: 91 },
    { week: "W3", goals: 92, attendance: 96, satisfaction: 89 },
    { week: "W4", goals: 89, attendance: 93, satisfaction: 92 },
    { week: "W5", goals: 94, attendance: 95, satisfaction: 94 },
    { week: "W6", goals: 91, attendance: 97, satisfaction: 93 }
  ];

  // Department distribution for pie chart
  const departmentData = [
    { name: "Esports Players", value: 45, fill: "#8B5CF6" },
    { name: "Content Creators", value: 32, fill: "#06D6A0" },
    { name: "Support Staff", value: 15, fill: "#F59E0B" },
    { name: "Management", value: 8, fill: "#EF4444" }
  ];

  // Activity feed data
  const recentActivity = [
    {
      id: 1,
      type: "goal_completed",
      user: "Alex Chen",
      action: "completed goal",
      target: "Stream 100 hours",
      time: "2 hours ago",
      icon: CheckCircle,
      color: "text-green-400"
    },
    {
      id: 2,
      type: "member_joined",
      user: "Sarah Kim",
      action: "joined team",
      target: "Content Creation",
      time: "4 hours ago",
      icon: UserPlus,
      color: "text-blue-400"
    },
    {
      id: 3,
      type: "tournament_win",
      user: "Team Alpha",
      action: "won tournament",
      target: "Valorant Championship",
      time: "1 day ago",
      icon: Award,
      color: "text-yellow-400"
    },
    {
      id: 4,
      type: "payment_processed",
      user: "Payroll System",
      action: "processed payments",
      target: "$45,600 to 12 members",
      time: "2 days ago",
      icon: DollarSign,
      color: "text-emerald-400"
    }
  ];

  // Quick actions data
  const quickActions = [
    {
      title: "Assign Goal",
      description: "Create new performance targets",
      icon: Target,
      color: "bg-blue-600/10 text-blue-600 border-blue-600/30",
      href: "/admin/goals/create"
    },
    {
      title: "Add Member",
      description: "Invite new team member",
      icon: UserPlus,
      color: "bg-blue-500/10 text-blue-400 border-blue-500/30",
      href: "/admin/team"
    },
    {
      title: "Process Payroll",
      description: "Review and approve payments",
      icon: CreditCard,
      color: "bg-orange-500/10 text-orange-400 border-orange-500/30",
      href: "/admin/payroll"
    },
    {
      title: "View Reports",
      description: "Analytics and insights",
      icon: BarChart3,
      color: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
      href: "/admin/reports"
    }
  ];

  return (
    <AdminLayout>
      {/* Onboarding Modals */}
      <WelcomeModal
        isOpen={onboarding.showWelcome}
        onClose={() => onboarding.skipOnboarding()}
        onStartTour={() => onboarding.startTour()}
        onStartSetup={() => {
          onboarding.startTour();
          setShowSetupWizard(true);
        }}
      />
      
      <SetupWizard
        isOpen={showSetupWizard}
        onClose={() => setShowSetupWizard(false)}
        onComplete={() => {
          setShowSetupWizard(false);
          onboarding.skipOnboarding();
        }}
        onStepComplete={(step) => {
          if (step === 'profile') onboarding.updateProfile();
          if (step === 'team') onboarding.setupTeam();
          if (step === 'payment') onboarding.addPaymentMethod();
          if (step === 'goals') onboarding.createFirstGoal();
        }}
      />
      
      <InteractiveTour
        isActive={onboarding.showTour}
        currentStepIndex={currentTourStep}
        onNext={() => setCurrentTourStep(currentTourStep + 1)}
        onPrev={() => setCurrentTourStep(currentTourStep - 1)}
        onSkip={() => onboarding.completeTour()}
        onComplete={() => {
          onboarding.completeTour();
          setCurrentTourStep(0);
        }}
      />
      
      <div className="p-6 space-y-6" data-tour="dashboard">
        {/* Progress Tracker for New Users */}
        {onboarding.isNewUser && !onboarding.showWelcome && (
          <ProgressTracker
            progress={onboarding.getProgress()}
            profileComplete={onboarding.profileComplete}
            teamSetup={onboarding.teamSetup}
            firstPaymentMethod={onboarding.firstPaymentMethod}
            firstGoalCreated={onboarding.firstGoalCreated}
            onResume={() => setShowSetupWizard(true)}
            onDismiss={() => onboarding.skipOnboarding()}
          />
        )}
        
        {/* Enhanced Header - World-Class Design */}
        <div className="glass-card p-8 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 neumorph-card flex items-center justify-center">
                  <Crown className="w-8 h-8 text-red-500" />
                </div>
                <div>
                  <AITooltip 
                    context="dashboard-overview" 
                    userRole="admin"
                    feature="dashboard"
                    trigger="hover"
                    size="lg"
                  >
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                      GT Pay Now Dashboard
                    </h1>
                  </AITooltip>
                  <p className="text-gray-400 text-lg mt-1">
                    Complete overview of your gaming organization's performance
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 glass-card px-3 py-1.5 border border-green-500/20">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">Live Data Sync</span>
                </div>
                <div className="flex items-center gap-2 glass-card px-3 py-1.5 border border-blue-500/20">
                  <Zap className="w-4 h-4 text-blue-400" />
                  <span className="text-blue-400 text-sm">24 automated processes</span>
                </div>
                <div className="flex items-center gap-2 glass-card px-3 py-1.5 border border-red-500/20">
                  <Shield className="w-4 h-4 text-red-400" />
                  <span className="text-red-400 text-sm">All systems operational</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="glass-card px-4 py-2.5 border border-white/10 text-white bg-transparent focus:border-red-500/50 transition-all"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
              </select>
              <button className="btn-secondary group">
                <Download className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Export Data
              </button>
              <button className="btn-primary relative">
                <Bell className="w-4 h-4 mr-2" />
                Alerts
                <span className="absolute -top-2 -right-2 px-2 py-0.5 text-xs bg-red-500 text-white font-bold rounded-full">
                  3
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics Grid - World-Class Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {keyMetrics.map((metric, index) => (
            <div key={index} className="group">
              <AITooltip 
                context="financial-analytics" 
                userRole="admin"
                feature={metric.title.toLowerCase().replace(/\s+/g, '-')}
                trigger="hover"
                size="md"
              >
                <div className="neumorph-card p-5 hover:shadow-glow transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 glass-card ${metric.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <metric.icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                    <div className={`flex items-center gap-1 ${
                      metric.changeType === 'positive' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {metric.changeType === 'positive' ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="text-sm font-bold">{metric.change}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-gray-400 text-sm">{metric.title}</p>
                    <p className="text-2xl font-bold text-white">{metric.value}</p>
                    <p className="text-xs text-gray-500">{metric.description}</p>
                  </div>
                  <div className="mt-3 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full ${metric.bgColor} animate-pulse`} style={{width: `${Math.random() * 40 + 60}%`}}></div>
                  </div>
                </div>
              </AITooltip>
            </div>
          ))}
        </div>

        {/* Payouts and Quick Actions Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <PayoutWidget className="lg:col-span-1" />
          
          {/* Quick Actions */}
          <div className="lg:col-span-2 glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <AITooltip 
                context="dashboard-overview" 
                userRole="admin"
                feature="quick-actions"
                trigger="hover"
                size="md"
              >
                <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                  <div className="p-2 glass-card bg-cyan-500/10">
                    <Zap className="w-5 h-5 text-cyan-400" />
                  </div>
                  Quick Actions
                </h3>
              </AITooltip>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.slice(0, 6).map((action, index) => (
                <div key={index} className={`p-4 border rounded-lg ${action.color} hover:scale-105 transition-all cursor-pointer`}>
                  <div className="flex items-center space-x-3">
                    <action.icon className="w-5 h-5" />
                    <div>
                      <h4 className="font-medium">{action.title}</h4>
                      <p className="text-sm opacity-80">{action.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment History Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PaymentWidget title="Recent Transactions" limit={5} />
          
          {/* Additional Stats or Widget can go here */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-blue-600/10">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                Payment Analytics
              </h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Completed Payments</span>
                <span className="text-xl font-bold text-green-400">85%</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Average Processing Time</span>
                <span className="text-xl font-bold text-blue-400">2.5h</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Monthly Volume</span>
                <span className="text-xl font-bold text-white">$45.2K</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section - World-Class Design */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trends */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-emerald-500/10">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
                Revenue & Profit Trends
              </h3>
              <button className="text-sm text-gray-400 hover:text-white transition-colors">
                View Details →
              </button>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#10B981" 
                    strokeWidth={3}
                    name="Revenue"
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="profit" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    name="Profit"
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="payroll" 
                    stroke="#F59E0B" 
                    strokeWidth={2}
                    name="Payroll"
                    dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Team Performance */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-blue-500/10">
                  <Activity className="w-5 h-5 text-blue-400" />
                </div>
                Team Performance Metrics
              </h3>
              <button className="text-sm text-gray-400 hover:text-white transition-colors">
                View Details →
              </button>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="week" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="goals" 
                    stackId="1" 
                    stroke="#8B5CF6" 
                    fill="#8B5CF6" 
                    fillOpacity={0.3}
                    name="Goals (%)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="attendance" 
                    stackId="2" 
                    stroke="#06B6D4" 
                    fill="#06B6D4" 
                    fillOpacity={0.3}
                    name="Attendance (%)"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="satisfaction" 
                    stackId="3" 
                    stroke="#10B981" 
                    fill="#10B981" 
                    fillOpacity={0.3}
                    name="Satisfaction (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Secondary Charts Row - World-Class Design */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Distribution */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-yellow-500/10">
                  <PieChartIcon className="w-5 h-5 text-yellow-400" />
                </div>
                Team Distribution
              </h3>
            </div>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-cyan-500/10">
                  <Zap className="w-5 h-5 text-cyan-400" />
                </div>
                Quick Actions
              </h3>
            </div>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <div key={index} className={`p-4 border rounded-lg ${action.color} hover:scale-105 transition-all cursor-pointer`}>
                  <div className="flex items-center space-x-3">
                    <action.icon className="w-5 h-5" />
                    <div>
                      <h4 className="font-medium">{action.title}</h4>
                      <p className="text-sm opacity-80">{action.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-purple-500/10">
                  <Activity className="w-5 h-5 text-purple-400" />
                </div>
                Recent Activity
              </h3>
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
                  <div className="flex-1">
                    <p className="text-white text-sm">
                      <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                      <span className="font-medium">{activity.target}</span>
                    </p>
                    <p className="text-white/50 text-xs">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Insights Section */}
        <div className="mb-8" data-tour="ai-insights">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Sparkles className="w-6 h-6 mr-2 text-purple-400" />
              AI-Powered Insights
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              onClick={() => setAiInsights(AIInsightsService.getInsights("admin"))}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Insights
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* High Priority Insights */}
            {aiInsights
              .filter(insight => insight.priority === "high")
              .slice(0, 3)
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
                    onAction={() => navigate(insight.actionUrl || "/admin/dashboard")}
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
                    onAction={() => navigate(insight.actionUrl || "/admin/dashboard")}
                    actionLabel={insight.actionLabel}
                  />
                );
              })}
            
            {/* Low Priority Insights */}
            {aiInsights
              .filter(insight => insight.priority === "low")
              .slice(0, 1)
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
                    onAction={() => navigate(insight.actionUrl || "/admin/dashboard")}
                    actionLabel={insight.actionLabel}
                  />
                );
              })}
          </div>
        </div>

        {/* AI Insights Summary */}
        <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">AI Analysis Complete</h3>
                  <p className="text-white/80">
                    {aiInsights.length} insights generated • {aiInsights.filter(i => i.actionRequired).length} require action
                  </p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Badge className="bg-red-500/20 text-red-300">
                  {aiInsights.filter(i => i.priority === "high").length} High Priority
                </Badge>
                <Badge className="bg-yellow-500/20 text-yellow-300">
                  {aiInsights.filter(i => i.priority === "medium").length} Medium
                </Badge>
                <Badge className="bg-green-500/20 text-green-300">
                  {aiInsights.filter(i => i.priority === "low").length} Low
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}