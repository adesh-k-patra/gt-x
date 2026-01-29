import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Plus,
  Target,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  Send,
  Archive,
  MoreHorizontal,
  FileText,
  Shield,
  Star,
  Trophy,
  Zap,
  Activity,
  BarChart3,
  Bell,
  MessageSquare,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus,
  Crown,
  Flame,
  Award
} from "lucide-react";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminGoalsDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedGoals, setSelectedGoals] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Comprehensive dashboard analytics
  const dashboardStats = [
    {
      title: "Active Goals",
      value: "23",
      change: "+3 this week",
      changeType: "positive",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      details: "3 urgent, 8 due this week",
      trend: [12, 15, 18, 23]
    },
    {
      title: "Verification Queue",
      value: "7",
      change: "2 urgent",
      changeType: "warning",
      icon: Shield,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      details: "Average review time: 2.4h",
      trend: [10, 8, 9, 7]
    },
    {
      title: "Completed This Month",
      value: "45",
      change: "+12 vs last month",
      changeType: "positive",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      details: "92% completion rate",
      trend: [30, 35, 42, 45]
    },
    {
      title: "Total Payouts",
      value: "$32,450",
      change: "+$8,200 this month",
      changeType: "positive",
      icon: DollarSign,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      details: "45 payments processed",
      trend: [20000, 24000, 28000, 32450]
    },
    {
      title: "Team Performance",
      value: "87%",
      change: "+5% this quarter",
      changeType: "positive",
      icon: BarChart3,
      color: "text-indigo-400",
      bgColor: "bg-indigo-500/10",
      details: "Above industry average",
      trend: [75, 80, 84, 87]
    },
    {
      title: "Auto-Verification",
      value: "18",
      change: "Synced today",
      changeType: "positive",
      icon: Zap,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      details: "Gamers Tag integration",
      trend: [12, 15, 16, 18]
    }
  ];

  // Real-time activity feed
  const recentActivity = [
    {
      id: 1,
      type: "goal_completed",
      user: "Alex Chen",
      action: "completed",
      target: "Stream 100 Hours Goal",
      amount: "$5,000",
      timestamp: "2 minutes ago",
      icon: CheckCircle,
      color: "text-green-400",
      priority: "high"
    },
    {
      id: 2,
      type: "proof_submitted",
      user: "Sarah Kim",
      action: "submitted proof for",
      target: "Tournament Performance",
      timestamp: "15 minutes ago",
      icon: FileText,
      color: "text-blue-400",
      priority: "medium"
    },
    {
      id: 3,
      type: "dispute_raised",
      user: "Marcus Rodriguez",
      action: "disputed verification for",
      target: "Content Creation Goal",
      timestamp: "1 hour ago",
      icon: AlertTriangle,
      color: "text-red-400",
      priority: "urgent"
    },
    {
      id: 4,
      type: "goal_created",
      user: "Admin User",
      action: "created new goal",
      target: "Weekly Streaming Targets",
      timestamp: "2 hours ago",
      icon: Plus,
      color: "text-purple-400",
      priority: "low"
    },
    {
      id: 5,
      type: "payment_processed",
      user: "Emma Wilson",
      action: "payment processed for",
      target: "Sponsorship Deliverables",
      amount: "$2,400",
      timestamp: "4 hours ago",
      icon: DollarSign,
      color: "text-green-400",
      priority: "medium"
    }
  ];

  // Performance insights
  const performanceInsights = [
    {
      title: "Top Performers This Week",
      type: "leaderboard",
      data: [
        { name: "Alex Chen", goals: 5, completion: "100%", earnings: "$8,400", rank: 1, trend: "up" },
        { name: "Sarah Kim", goals: 4, completion: "95%", earnings: "$6,800", rank: 2, trend: "up" },
        { name: "Marcus Rodriguez", goals: 3, completion: "90%", earnings: "$5,200", rank: 3, trend: "down" },
        { name: "Emma Wilson", goals: 3, completion: "88%", earnings: "$4,900", rank: 4, trend: "up" }
      ]
    },
    {
      title: "Goal Categories Performance",
      type: "categories",
      data: [
        { category: "Streaming", completed: 12, total: 15, rate: "80%", trend: "stable", color: "bg-blue-500" },
        { category: "Tournament", completed: 8, total: 9, rate: "89%", trend: "up", color: "bg-green-500" },
        { category: "Content", completed: 15, total: 18, rate: "83%", trend: "up", color: "bg-purple-500" },
        { category: "Sponsorship", completed: 10, total: 12, rate: "83%", trend: "stable", color: "bg-yellow-500" }
      ]
    },
    {
      title: "Critical Alerts",
      type: "alerts",
      data: [
        { 
          type: "overdue", 
          count: 3, 
          description: "Goals past deadline", 
          severity: "critical",
          action: "Review immediately"
        },
        { 
          type: "disputes", 
          count: 2, 
          description: "Active disputes", 
          severity: "high",
          action: "Resolve conflicts"
        },
        { 
          type: "pending_verification", 
          count: 7, 
          description: "Awaiting verification", 
          severity: "medium",
          action: "Review queue"
        },
        { 
          type: "payment_due", 
          count: 12, 
          description: "Payments due soon", 
          severity: "low",
          action: "Process payouts"
        }
      ]
    }
  ];

  // Quick action items
  const quickActions = [
    {
      title: "Bulk Reminder",
      description: "Send reminders to multiple members",
      icon: Send,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      action: () => {
        apiRequest("POST", "/api/admin/goals/bulk-reminder", {})
          .then(() => {
            toast({
              title: "Reminders Sent",
              description: "Bulk reminders have been sent successfully.",
            });
          })
          .catch(error => {
            toast({
              title: "Error",
              description: error.message || "Failed to send reminders. Please try again.",
              variant: "destructive",
            });
          });
      }
    },
    {
      title: "Sync Gamers Tag",
      description: "Force sync all connected profiles",
      icon: RefreshCw,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      action: () => {
        apiRequest("POST", "/api/admin/goals/sync-gamers-tag", {})
          .then(() => {
            toast({
              title: "Sync Started",
              description: "Gamers Tag profiles are being synced.",
            });
          })
          .catch(error => {
            toast({
              title: "Error",
              description: error.message || "Failed to sync data. Please try again.",
              variant: "destructive",
            });
          });
      }
    },
    {
      title: "Generate Report",
      description: "Export comprehensive analytics",
      icon: Download,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      action: () => {
        apiRequest("POST", "/api/admin/goals/generate-report", {})
          .then(() => {
            toast({
              title: "Report Generated",
              description: "Your analytics report is being generated.",
            });
          })
          .catch(error => {
            toast({
              title: "Error",
              description: error.message || "Failed to generate report. Please try again.",
              variant: "destructive",
            });
          });
      }
    },
    {
      title: "Archive Completed",
      description: "Archive all completed goals",
      icon: Archive,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      action: () => {
        apiRequest("POST", "/api/admin/goals/archive-completed", {})
          .then(() => {
            toast({
              title: "Goals Archived",
              description: "All completed goals have been archived successfully.",
            });
          })
          .catch(error => {
            toast({
              title: "Error",
              description: error.message || "Failed to archive goals. Please try again.",
              variant: "destructive",
            });
          });
      }
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Enhanced Header with Real-time Status */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Crown className="w-8 h-8 mr-3 text-yellow-400" />
              Goals Command Center
            </h1>
            <p className="text-white/80 mt-2">Comprehensive goal management, analytics, and performance tracking</p>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Real-time sync active</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span className="text-cyan-400 text-sm">18 auto-verified today</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              className="bg-black/50 border-white/20 text-white"
              onClick={() => setLocation("/admin/goals/verification-queue")}
            >
              <Shield className="w-4 h-4 mr-2" />
              Verification Queue
              <Badge className="ml-2 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                7
              </Badge>
            </Button>
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => setLocation("/admin/goals/create")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Goal
            </Button>
          </div>
        </div>

        {/* Executive Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {dashboardStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all group relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center text-xs ${
                    stat.changeType === 'positive' ? 'text-green-400' : 
                    stat.changeType === 'warning' ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {stat.changeType === 'positive' ? <ArrowUp className="w-3 h-3 mr-1" /> : 
                     stat.changeType === 'warning' ? <Minus className="w-3 h-3 mr-1" /> : 
                     <ArrowDown className="w-3 h-3 mr-1" />}
                    {stat.change.split(' ')[0]}
                  </div>
                </div>
                <div>
                  <p className="text-white/60 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-white/50 text-xs">{stat.details}</p>
                </div>
                {/* Mini trend chart */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-black border border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/10">
              <Activity className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-white data-[state=active]:bg-white/10">
              <BarChart3 className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="alerts" className="text-white data-[state=active]:bg-white/10">
              <AlertTriangle className="w-4 h-4 mr-2" />
              Alerts
            </TabsTrigger>
            <TabsTrigger value="goals" className="text-white data-[state=active]:bg-white/10">
              <Target className="w-4 h-4 mr-2" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-white/10">
              <Trophy className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Performance Insights */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceInsights[0].data.map((performer: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 border border-white/20 flex items-center justify-center text-sm font-bold ${
                            index === 0 ? 'bg-yellow-500/20 text-yellow-400' :
                            index === 1 ? 'bg-gray-500/20 text-gray-400' :
                            'bg-orange-500/20 text-orange-400'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{performer.name}</p>
                            <p className="text-white/60 text-xs">{performer.goals} goals • {performer.completion}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-medium text-sm">{performer.earnings}</p>
                          <div className="flex items-center text-xs">
                            {performer.trend === 'up' ? 
                              <ArrowUp className="w-3 h-3 text-green-400 mr-1" /> :
                              <ArrowDown className="w-3 h-3 text-red-400 mr-1" />
                            }
                            <span className={performer.trend === 'up' ? 'text-green-400' : 'text-red-400'}>
                              {performer.trend}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Category Performance */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-blue-400" />
                    Category Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceInsights[1].data.map((category: any, index: number) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 ${category.color}`}></div>
                            <span className="text-white text-sm">{category.category}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-white/60 text-sm">{category.rate}</span>
                            {category.trend === 'up' ? 
                              <ArrowUp className="w-3 h-3 text-green-400" /> :
                              <Minus className="w-3 h-3 text-yellow-400" />
                            }
                          </div>
                        </div>
                        <div className="w-full bg-white/10 h-2">
                          <div 
                            className={`h-2 ${category.color} transition-all`}
                            style={{ width: category.rate }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-white/50">
                          <span>{category.completed} completed</span>
                          <span>{category.total} total</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Critical Alerts */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
                    Critical Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceInsights[2].data.map((alert: any, index: number) => (
                      <div key={index} className={`p-3 border border-white/10 ${
                        alert.severity === 'critical' ? 'bg-red-500/10 border-red-500/20' :
                        alert.severity === 'high' ? 'bg-orange-500/10 border-orange-500/20' :
                        alert.severity === 'medium' ? 'bg-yellow-500/10 border-yellow-500/20' :
                        'bg-blue-500/10 border-blue-500/20'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <span className={`text-2xl font-bold ${
                              alert.severity === 'critical' ? 'text-red-400' :
                              alert.severity === 'high' ? 'text-orange-400' :
                              alert.severity === 'medium' ? 'text-yellow-400' :
                              'text-blue-400'
                            }`}>
                              {alert.count}
                            </span>
                            <div>
                              <p className="text-white font-medium text-sm">{alert.description}</p>
                              <p className="text-white/60 text-xs">{alert.action}</p>
                            </div>
                          </div>
                          <Badge className={
                            alert.severity === 'critical' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                            alert.severity === 'high' ? 'bg-orange-500/20 text-orange-400 border-orange-500/30' :
                            alert.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                            'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          }>
                            {alert.severity}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Real-time Activity Feed */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-purple-400" />
                    Real-time Activity
                    <div className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-white/5 transition-colors">
                        <div className={`w-8 h-8 border border-white/20 flex items-center justify-center flex-shrink-0 ${
                          activity.priority === 'urgent' ? 'border-red-500/50 bg-red-500/10' :
                          activity.priority === 'high' ? 'border-orange-500/50 bg-orange-500/10' :
                          'border-white/20 bg-white/5'
                        }`}>
                          <activity.icon className={`w-4 h-4 ${activity.color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-sm">
                            <span className="font-medium">{activity.user}</span> {activity.action}{" "}
                            <span className="font-medium text-blue-400">{activity.target}</span>
                            {activity.amount && (
                              <span className="text-green-400 font-medium"> • {activity.amount}</span>
                            )}
                          </p>
                          <p className="text-white/50 text-xs">{activity.timestamp}</p>
                        </div>
                        {activity.priority === 'urgent' && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            Urgent
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <Button variant="outline" className="w-full bg-black/50 border-white/20 text-white">
                      View Full Activity Log
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions Center */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-cyan-400" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {quickActions.map((action, index) => (
                      <div 
                        key={index}
                        className="p-4 bg-white/5 border border-white/10 hover:border-white/20 cursor-pointer transition-all group"
                        onClick={action.action}
                      >
                        <div className={`w-10 h-10 ${action.bgColor} border border-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                          <action.icon className={`w-5 h-5 ${action.color}`} />
                        </div>
                        <h4 className="text-white font-medium text-sm mb-1">{action.title}</h4>
                        <p className="text-white/60 text-xs">{action.description}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-white/20">
                    <div className="grid grid-cols-2 gap-2">
                      <Button size="sm" className="btn-primary">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Goal
                      </Button>
                      <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Team Chat
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <div className="text-center py-12">
              <Target className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">Goals Management</h3>
              <p className="text-white/60 mb-6">This will redirect to the main goals management page</p>
              <Button 
                className="btn-primary"
                onClick={() => setLocation("/admin/goals")}
              >
                Go to Goals Management
              </Button>
            </div>
          </TabsContent>

          {/* Other tabs content can be added here */}
          <TabsContent value="performance" className="space-y-6">
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">Performance Analytics</h3>
              <p className="text-white/60">Detailed performance metrics and analytics dashboard</p>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <div className="text-center py-12">
              <AlertTriangle className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">Alert Management</h3>
              <p className="text-white/60">Monitor and manage critical alerts and notifications</p>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">Advanced Analytics</h3>
              <p className="text-white/60">Comprehensive analytics and reporting suite</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}