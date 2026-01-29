import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Target,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Plus,
  Shield,
  BarChart3,
  Activity,
  Crown,
  Trophy,
  Star,
  Zap,
  ArrowUp,
  ArrowDown,
  Minus,
  Bell,
  Download,
  Eye
} from "lucide-react";
import { useLocation } from "wouter";

export default function AdminGoalsOverview() {
  const [, setLocation] = useLocation();
  const [selectedTab, setSelectedTab] = useState("overview");

  // Dashboard statistics
  const dashboardStats = [
    {
      title: "Total Goals Created",
      value: "156",
      change: "+23 this month",
      changeType: "positive",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      details: "Goals assigned to team"
    },
    {
      title: "Active Goals",
      value: "89",
      change: "57% completion rate",
      changeType: "positive",
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      details: "Currently in progress"
    },
    {
      title: "Pending Review",
      value: "12",
      change: "3 urgent",
      changeType: "warning",
      icon: Shield,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      details: "Awaiting verification"
    },
    {
      title: "Team Performance",
      value: "87%",
      change: "+5% this quarter",
      changeType: "positive",
      icon: TrendingUp,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      details: "Average completion"
    },
    {
      title: "Total Payouts",
      value: "$45,200",
      change: "+$12,800 this month",
      changeType: "positive",
      icon: Trophy,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      details: "Goal rewards paid"
    },
    {
      title: "Auto-Verified",
      value: "34",
      change: "Today via Gamers Tag",
      changeType: "positive",
      icon: Zap,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      details: "Real-time verification"
    }
  ];

  // Team performance data
  const teamPerformance = [
    { name: "Alex Chen", totalGoals: 15, completed: 14, inProgress: 1, completionRate: 93, earnings: "$8,400" },
    { name: "Sarah Kim", totalGoals: 12, completed: 11, inProgress: 1, completionRate: 92, earnings: "$6,800" },
    { name: "Marcus Rodriguez", totalGoals: 18, completed: 15, inProgress: 3, completionRate: 83, earnings: "$9,200" },
    { name: "Emma Wilson", totalGoals: 10, completed: 9, inProgress: 1, completionRate: 90, earnings: "$5,600" },
    { name: "David Park", totalGoals: 14, completed: 11, inProgress: 3, completionRate: 79, earnings: "$7,100" }
  ];

  // Goal categories breakdown
  const goalCategories = [
    { category: "Performance Goals", total: 45, completed: 38, rate: 84, color: "bg-blue-500" },
    { category: "Skill Development", total: 28, completed: 24, rate: 86, color: "bg-green-500" },
    { category: "Content Creation", total: 32, completed: 26, rate: 81, color: "bg-blue-500" },
    { category: "Team Collaboration", total: 21, completed: 19, rate: 90, color: "bg-yellow-500" },
    { category: "Sponsorship Deliverables", total: 18, completed: 16, rate: 89, color: "bg-indigo-500" },
    { category: "Tournament Preparation", total: 12, completed: 10, rate: 83, color: "bg-red-500" }
  ];

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      type: "goal_completed",
      member: "Alex Chen",
      action: "completed",
      goal: "Stream 100 Hours Goal",
      timestamp: "15 minutes ago",
      amount: "$5,000",
      icon: CheckCircle,
      color: "text-green-400"
    },
    {
      id: 2,
      type: "goal_created",
      member: "Admin",
      action: "created goal for",
      goal: "Sarah Kim - Weekly Content",
      timestamp: "1 hour ago",
      icon: Plus,
      color: "text-blue-400"
    },
    {
      id: 3,
      type: "proof_submitted",
      member: "Marcus Rodriguez",
      action: "submitted proof for",
      goal: "Tournament Performance",
      timestamp: "2 hours ago",
      icon: Shield,
      color: "text-yellow-400"
    },
    {
      id: 4,
      type: "goal_verified",
      member: "Emma Wilson",
      action: "goal verified for",
      goal: "Daily Practice Hours",
      timestamp: "3 hours ago",
      icon: CheckCircle,
      color: "text-green-400"
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Crown className="w-8 h-8 mr-3 text-yellow-400" />
              Goals Overview
            </h1>
            <p className="text-white/80 mt-2">Comprehensive view of all goals you've assigned to your team</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              className="bg-black/50 border-white/20 text-white"
              onClick={() => setLocation("/admin/goals")}
            >
              <Target className="w-4 h-4 mr-2" />
              Manage Goals
            </Button>
            <Button 
              variant="outline" 
              className="bg-black/50 border-white/20 text-white"
              onClick={() => setLocation("/admin/goals/verification-queue")}
            >
              <Shield className="w-4 h-4 mr-2" />
              Review Queue
              <Badge className="ml-2 bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                12
              </Badge>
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

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {dashboardStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all group">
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
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-black border border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/10">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="team" className="text-white data-[state=active]:bg-white/10">
              <Users className="w-4 h-4 mr-2" />
              Team Performance
            </TabsTrigger>
            <TabsTrigger value="categories" className="text-white data-[state=active]:bg-white/10">
              <Target className="w-4 h-4 mr-2" />
              Goal Categories
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-white data-[state=active]:bg-white/10">
              <Activity className="w-4 h-4 mr-2" />
              Recent Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full btn-primary justify-start"
                    onClick={() => setLocation("/admin/goals/create")}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Goal for Team Member
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full bg-black/50 border-white/20 text-white justify-start"
                    onClick={() => setLocation("/admin/goals/verification-queue")}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Review Pending Submissions (12)
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full bg-black/50 border-white/20 text-white justify-start"
                    onClick={() => setLocation("/admin/goals")}
                  >
                    <Target className="w-4 h-4 mr-2" />
                    View All Goals
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full bg-black/50 border-white/20 text-white justify-start"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Goals Report
                  </Button>
                </CardContent>
              </Card>

              {/* Alerts & Notifications */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Bell className="w-5 h-5 mr-2 text-yellow-400" />
                    Alerts & Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-red-500/10 border border-red-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-red-400 font-medium text-sm">Overdue Goals</h4>
                      <Badge className="bg-red-500/20 text-red-400 border-red-500/30">5</Badge>
                    </div>
                    <p className="text-white/80 text-xs mb-3">5 goals are past their deadline</p>
                    <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                      Review Overdue
                    </Button>
                  </div>

                  <div className="p-3 bg-yellow-500/10 border border-yellow-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-yellow-400 font-medium text-sm">Pending Verification</h4>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">12</Badge>
                    </div>
                    <p className="text-white/80 text-xs mb-3">12 submissions awaiting review</p>
                    <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-black">
                      Review Queue
                    </Button>
                  </div>

                  <div className="p-3 bg-blue-500/10 border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-blue-400 font-medium text-sm">Due This Week</h4>
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">8</Badge>
                    </div>
                    <p className="text-white/80 text-xs mb-3">8 goals due in next 7 days</p>
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white">
                      View Upcoming
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="team" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Team Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamPerformance.map((member, index) => (
                    <div key={index} className="p-4 bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-white/10 border border-white/20 flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-400" />
                          </div>
                          <div>
                            <h4 className="text-white font-medium">{member.name}</h4>
                            <p className="text-white/60 text-sm">{member.completionRate}% completion rate</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-medium">{member.earnings}</p>
                          <p className="text-white/60 text-sm">Total earned</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-3">
                        <div className="text-center">
                          <p className="text-white font-medium">{member.totalGoals}</p>
                          <p className="text-white/60 text-xs">Total Goals</p>
                        </div>
                        <div className="text-center">
                          <p className="text-green-400 font-medium">{member.completed}</p>
                          <p className="text-white/60 text-xs">Completed</p>
                        </div>
                        <div className="text-center">
                          <p className="text-yellow-400 font-medium">{member.inProgress}</p>
                          <p className="text-white/60 text-xs">In Progress</p>
                        </div>
                      </div>

                      <div className="w-full bg-white/10 h-2">
                        <div 
                          className="h-2 bg-blue-500 transition-all"
                          style={{ width: `${member.completionRate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Goal Categories Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {goalCategories.map((category, index) => (
                    <div key={index} className="p-4 bg-white/5 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-white font-medium">{category.category}</h4>
                        <Badge className="bg-white/10 text-white/80 border-white/20">
                          {category.rate}%
                        </Badge>
                      </div>
                      
                      <div className="mb-3">
                        <div className="w-full bg-white/10 h-3">
                          <div 
                            className={`h-3 ${category.color} transition-all`}
                            style={{ width: `${category.rate}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-between text-sm text-white/60">
                        <span>{category.completed} completed</span>
                        <span>{category.total} total</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Goal Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-white/5 transition-colors">
                      <div className="w-8 h-8 border border-white/20 flex items-center justify-center flex-shrink-0">
                        <activity.icon className={`w-4 h-4 ${activity.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm">
                          <span className="font-medium">{activity.member}</span> {activity.action}{" "}
                          <span className="font-medium text-blue-400">{activity.goal}</span>
                          {activity.amount && (
                            <span className="text-green-400 font-medium"> • {activity.amount}</span>
                          )}
                        </p>
                        <p className="text-white/50 text-xs">{activity.timestamp}</p>
                      </div>
                      <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}