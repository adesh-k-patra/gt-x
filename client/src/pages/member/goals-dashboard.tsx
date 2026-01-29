import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target,
  Trophy,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Star,
  Zap,
  Activity,
  Calendar,
  Users,
  Eye,
  Upload,
  MessageSquare,
  Award,
  Crown,
  Medal,
  Flame,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Minus
} from "lucide-react";
import { useLocation } from "wouter";

export default function MemberGoalsDashboard() {
  const [, setLocation] = useLocation();

  // Enhanced member performance data
  const memberStats = [
    {
      title: "Active Goals",
      value: "5",
      change: "2 due soon",
      changeType: "warning",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      details: "3 on track, 1 at risk"
    },
    {
      title: "Completed This Month",
      value: "12",
      change: "+3 vs last month",
      changeType: "positive",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      details: "100% completion rate"
    },
    {
      title: "Total Earned",
      value: "$8,450",
      change: "+$1,200 this month",
      changeType: "positive",
      icon: DollarSign,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      details: "Next payout: $2,100"
    },
    {
      title: "Performance Score",
      value: "92%",
      change: "+8% this quarter",
      changeType: "positive",
      icon: TrendingUp,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      details: "Top 10% performer"
    },
    {
      title: "Goal Streak",
      value: "15",
      change: "Days in a row",
      changeType: "positive",
      icon: Flame,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      details: "Personal best!"
    },
    {
      title: "Gamers Tag Points",
      value: "2,850",
      change: "+150 today",
      changeType: "positive",
      icon: Star,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      details: "Rank: Diamond"
    }
  ];

  // Gamification elements
  const badges = [
    { name: "Goal Crusher", icon: Trophy, color: "text-yellow-400", description: "Complete 10 goals in a month", earned: true },
    { name: "Streak Master", icon: Flame, color: "text-orange-400", description: "15-day goal completion streak", earned: true },
    { name: "Overachiever", icon: Star, color: "text-blue-400", description: "Exceed goal targets by 20%", earned: true },
    { name: "Team Player", icon: Users, color: "text-blue-400", description: "Complete 5 team goals", earned: false },
    { name: "Speed Demon", icon: Zap, color: "text-cyan-400", description: "Complete goal before 50% deadline", earned: false },
    { name: "Perfectionist", icon: Crown, color: "text-indigo-400", description: "100% goal completion rate", earned: false }
  ];

  // Leaderboard data
  const leaderboard = [
    { rank: 1, name: "Sarah Kim", points: 3250, badge: "👑", earnings: "$12,400" },
    { rank: 2, name: "You", points: 2850, badge: "💎", earnings: "$8,450", isCurrentUser: true },
    { rank: 3, name: "Marcus Rodriguez", points: 2650, badge: "🥉", earnings: "$7,200" },
    { rank: 4, name: "Emma Wilson", points: 2400, badge: "🔥", earnings: "$6,800" },
    { rank: 5, name: "Alex Thompson", points: 2200, badge: "⭐", earnings: "$5,900" }
  ];

  // Active goals with enhanced data
  const activeGoals = [
    {
      id: 1,
      title: "Stream 100 Hours - Sponsor Partnership",
      contractId: "CT-000001",
      period: "Monthly",
      progress: 88,
      status: "in_progress",
      deadline: "6 days left",
      priority: "high",
      reward: "$5,000",
      metrics: [
        { name: "Stream Hours", current: 88, target: 100, unit: "hours", progress: 88 },
        { name: "Avg Viewership", current: 1250, target: 1000, unit: "viewers", progress: 125 }
      ],
      proofStatus: "submitted",
      lastActivity: "2 hours ago"
    },
    {
      id: 2,
      title: "Weekly Content Creation",
      contractId: null,
      period: "Weekly",
      progress: 60,
      status: "in_progress", 
      deadline: "2 days left",
      priority: "medium",
      reward: "$1,500",
      metrics: [
        { name: "Videos Posted", current: 3, target: 5, unit: "videos", progress: 60 },
        { name: "Total Views", current: 18500, target: 25000, unit: "views", progress: 74 }
      ],
      proofStatus: "pending",
      lastActivity: "1 day ago"
    },
    {
      id: 3,
      title: "Tournament Performance Q1",
      contractId: "CT-000002", 
      period: "Quarterly",
      progress: 100,
      status: "completed",
      deadline: "Completed",
      priority: "high",
      reward: "$3,000",
      metrics: [
        { name: "Tournament Wins", current: 3, target: 3, unit: "wins", progress: 100 }
      ],
      proofStatus: "verified",
      lastActivity: "3 days ago"
    }
  ];

  // Recent activity feed
  const recentActivity = [
    {
      id: 1,
      type: "goal_completed",
      title: "Tournament Performance Q1 completed!",
      description: "You earned $3,000 and gained 200 points",
      timestamp: "3 days ago",
      icon: CheckCircle,
      color: "text-green-400"
    },
    {
      id: 2,
      type: "proof_submitted",
      title: "Proof submitted for Stream Hours",
      description: "Verification pending by admin",
      timestamp: "1 day ago",
      icon: Upload,
      color: "text-blue-400"
    },
    {
      id: 3,
      type: "badge_earned",
      title: "New badge earned: Streak Master!",
      description: "15-day goal completion streak achieved",
      timestamp: "2 days ago",
      icon: Award,
      color: "text-blue-400"
    },
    {
      id: 4,
      type: "goal_assigned",
      title: "New goal assigned: Daily Practice",
      description: "Practice 2 hours daily for skill improvement",
      timestamp: "1 week ago",
      icon: Target,
      color: "text-yellow-400"
    }
  ];

  // Upcoming payments
  const upcomingPayments = [
    { goal: "Stream Hours Goal", amount: "$2,100", date: "Jan 30, 2025", status: "pending" },
    { goal: "Content Creation", amount: "$1,500", date: "Feb 5, 2025", status: "scheduled" },
    { goal: "Sponsorship Deliverable", amount: "$800", date: "Feb 10, 2025", status: "scheduled" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'at_risk': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Welcome back, Alex! 👋</h1>
            <p className="text-white/80 mt-2">Your Performance Snapshot & Goal Dashboard</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => setLocation("/member/goals")}
            >
              <Target className="w-4 h-4 mr-2" />
              View All Goals
            </Button>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {memberStats.map((stat, index) => (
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

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Goals */}
          <div className="lg:col-span-2">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center">
                    <Target className="w-5 h-5 mr-2 text-blue-400" />
                    My Active Goals
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="bg-black/50 border-white/20 text-white"
                    onClick={() => setLocation("/member/goals")}
                  >
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeGoals.map((goal) => (
                    <div key={goal.id} className="p-4 bg-white/5 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                         onClick={() => setLocation(`/member/goals/${goal.id}`)}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-white font-medium">{goal.title}</h4>
                            {goal.contractId && (
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                                {goal.contractId}
                              </Badge>
                            )}
                            <Badge className={getStatusColor(goal.status)} size="sm">
                              {goal.status.replace('_', ' ')}
                            </Badge>
                            <Badge className={getPriorityColor(goal.priority)} size="sm">
                              {goal.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-white/60 mb-3">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              {goal.period}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {goal.deadline}
                            </span>
                            <span className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              {goal.reward}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Progress */}
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white/80 text-sm">Overall Progress</span>
                          <span className="text-white font-medium">{goal.progress}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-2">
                          <div 
                            className={`h-2 transition-all ${
                              goal.progress >= 100 ? 'bg-green-500' : 
                              goal.progress >= 75 ? 'bg-blue-500' : 
                              goal.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(goal.progress, 100)}%` }}
                          />
                        </div>
                      </div>

                      {/* Metrics */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                        {goal.metrics.slice(0, 2).map((metric, index) => (
                          <div key={index} className="text-sm">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-white/60">{metric.name}</span>
                              <span className="text-white">{metric.current}/{metric.target} {metric.unit}</span>
                            </div>
                            <div className="w-full bg-white/10 h-1">
                              <div 
                                className={`h-1 ${metric.progress >= 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                                style={{ width: `${Math.min(metric.progress, 100)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/20">
                        <div className="flex items-center space-x-2 text-xs">
                          <span className="text-white/50">Last activity: {goal.lastActivity}</span>
                          <Badge className={goal.proofStatus === 'verified' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 
                                          goal.proofStatus === 'submitted' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                          'bg-red-500/20 text-red-400 border-red-500/30'} size="sm">
                            {goal.proofStatus}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          {goal.proofStatus === 'pending' && (
                            <Button size="sm" className="btn-primary">
                              <Upload className="w-4 h-4 mr-1" />
                              Submit Proof
                            </Button>
                          )}
                          <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Gamification & Activity */}
          <div className="space-y-6">
            {/* Gamification Section */}
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-400" />
                  My Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Points & Rank */}
                  <div className="text-center p-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-blue-500/30">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Crown className="w-6 h-6 text-yellow-400" />
                      <span className="text-xl font-bold text-white">2,850 Points</span>
                    </div>
                    <p className="text-white/60 text-sm">Diamond Rank • #2 This Week</p>
                  </div>

                  {/* Badges */}
                  <div>
                    <h4 className="text-white font-medium mb-3">Recent Badges</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {badges.filter(badge => badge.earned).slice(0, 4).map((badge, index) => (
                        <div key={index} className="p-2 bg-white/5 border border-white/10 text-center">
                          <badge.icon className={`w-6 h-6 ${badge.color} mx-auto mb-1`} />
                          <p className="text-xs text-white font-medium">{badge.name}</p>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-3 bg-black/50 border-white/20 text-white text-sm">
                      View All Badges
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
                  Weekly Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.slice(0, 5).map((player) => (
                    <div key={player.rank} className={`flex items-center justify-between p-3 border border-white/10 ${
                      player.isCurrentUser ? 'bg-blue-500/10 border-blue-500/30' : 'bg-white/5'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{player.badge}</span>
                        <div>
                          <p className={`font-medium text-sm ${player.isCurrentUser ? 'text-blue-400' : 'text-white'}`}>
                            {player.name}
                          </p>
                          <p className="text-white/60 text-xs">{player.points} points</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-medium text-sm">{player.earnings}</p>
                        <p className="text-white/50 text-xs">#{player.rank}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 bg-black/50 border-white/20 text-white">
                  View Full Leaderboard
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Payments */}
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-green-400" />
                  Upcoming Payments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingPayments.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 border border-white/10">
                      <div>
                        <p className="text-white font-medium text-sm">{payment.goal}</p>
                        <p className="text-white/60 text-xs">{payment.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-medium">{payment.amount}</p>
                        <Badge className={payment.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'} size="sm">
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/20 text-center">
                  <p className="text-white font-medium">Total Expected: $4,400</p>
                  <p className="text-white/60 text-sm">Next 30 days</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card className="bg-black border border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Activity className="w-5 h-5 mr-2 text-blue-400" />
              Recent Goal Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="p-4 bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 border border-white/20 flex items-center justify-center flex-shrink-0`}>
                      <activity.icon className={`w-5 h-5 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium text-sm mb-1">{activity.title}</h4>
                      <p className="text-white/60 text-xs mb-2">{activity.description}</p>
                      <p className="text-white/50 text-xs">{activity.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Button variant="outline" className="bg-black/50 border-white/20 text-white">
                <Activity className="w-4 h-4 mr-2" />
                View Activity Log
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MemberLayout>
  );
}