import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Target,
  Calendar,
  DollarSign,
  Trophy,
  Clock,
  CheckCircle,
  AlertTriangle,
  Upload,
  FileText,
  Activity,
  TrendingUp,
  Eye,
  MessageSquare,
  Filter,
  Search,
  Plus,
  Link2,
  Type,
  Gamepad2,
  Star,
  Download,
  TrendingDown
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogBody,
} from "@/components/ui/dialog";
import { useLocation } from "wouter";

export default function AdminMyGoalsPage() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showProofModal, setShowProofModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);

  // Overview statistics for admin's personal goals
  const overviewStats = [
    {
      title: "My Active Goals",
      value: "8",
      change: "+2 this month",
      changeType: "positive",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Completed",
      value: "15",
      change: "93% success rate",
      changeType: "positive",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Total Earnings",
      value: "$24,500",
      change: "+$5,200 this quarter",
      changeType: "positive",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Performance",
      value: "A+",
      change: "Top 5% performer",
      changeType: "positive",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    }
  ];

  // Enhanced goals data with more comprehensive information
  const myGoals = [
    {
      id: 1,
      title: "Leadership Development Program",
      description: "Complete advanced management training and implement new leadership strategies",
      category: "Professional Development",
      assignedBy: "CEO - David Martinez",
      assignedByAvatar: "/api/placeholder/32/32",
      status: "in_progress",
      priority: "high",
      startDate: "2025-01-01",
      endDate: "2025-03-31",
      progress: 65,
      reward: "$8,000",
      bonusReward: "$2,000",
      currency: "USD",
      milestones: [
        { name: "Initial Assessment", completed: true, date: "2025-01-05" },
        { name: "Training Modules 1-3", completed: true, date: "2025-01-15" },
        { name: "Mid-point Review", completed: true, date: "2025-01-20" },
        { name: "Strategy Implementation", completed: false, date: "2025-02-15" },
        { name: "Final Presentation", completed: false, date: "2025-03-25" }
      ],
      metrics: {
        hoursCompleted: 26,
        hoursRequired: 40,
        teamSatisfaction: 88,
        strategiesImplemented: 2,
        strategiesRequired: 3
      },
      teamMembers: [
        { name: "Sarah Chen", role: "Mentor", avatar: "/api/placeholder/24/24" },
        { name: "Mike Rodriguez", role: "Coach", avatar: "/api/placeholder/24/24" }
      ],
      tags: ["Leadership", "Management", "Executive Track"],
      attachments: 4,
      comments: 12,
      lastActivity: "2 hours ago",
      nextDeadline: "Strategy Report - Feb 15",
      riskLevel: "low",
      estimatedCompletion: "2025-03-15"
    },
    {
      id: 2,
      title: "Platform Growth Targets",
      description: "Achieve specific user acquisition and revenue growth targets for Q1",
      category: "Business KPIs",
      assignedBy: "COO - Sarah Johnson",
      assignedByAvatar: "/api/placeholder/32/32",
      status: "in_progress", 
      priority: "urgent",
      startDate: "2025-01-01",
      endDate: "2025-03-31",
      progress: 78,
      reward: "$12,000",
      bonusReward: "$5,000",
      currency: "USD",
      milestones: [
        { name: "Q1 Kickoff", completed: true, date: "2025-01-02" },
        { name: "First Month Target", completed: true, date: "2025-01-31" },
        { name: "Mid-Quarter Review", completed: true, date: "2025-02-15" },
        { name: "Feature Launch 1", completed: true, date: "2025-02-01" },
        { name: "Final Quarter Push", completed: false, date: "2025-03-15" }
      ],
      metrics: {
        currentMAU: 125000,
        targetMAU: 150000,
        currentRevenue: 1560000,
        targetRevenue: 2000000,
        churnRate: 5.2,
        featuresLaunched: 1
      },
      teamMembers: [
        { name: "Product Team", role: "12 members", avatar: "/api/placeholder/24/24" },
        { name: "Growth Team", role: "8 members", avatar: "/api/placeholder/24/24" },
        { name: "Engineering", role: "15 members", avatar: "/api/placeholder/24/24" }
      ],
      tags: ["Revenue", "Growth", "Q1 2025", "Critical"],
      attachments: 8,
      comments: 34,
      lastActivity: "30 minutes ago",
      nextDeadline: "Feature Launch 2 - Mar 1",
      riskLevel: "medium",
      estimatedCompletion: "2025-03-25"
    },
    {
      id: 3,
      title: "Team Performance Optimization",
      description: "Improve team efficiency and implement new workflow processes",
      category: "Management",
      assignedBy: "CEO - David Martinez",
      assignedByAvatar: "/api/placeholder/32/32",
      status: "completed",
      priority: "medium",
      startDate: "2024-10-01",
      endDate: "2024-12-31",
      progress: 100,
      reward: "$5,000",
      bonusReward: "$1,000",
      currency: "USD",
      milestones: [
        { name: "Initial Assessment", completed: true, date: "2024-10-05" },
        { name: "Process Mapping", completed: true, date: "2024-10-20" },
        { name: "System Implementation", completed: true, date: "2024-11-15" },
        { name: "Team Training", completed: true, date: "2024-12-01" },
        { name: "Final Review", completed: true, date: "2024-12-28" }
      ],
      metrics: {
        deliveryTimeReduction: 22,
        teamUtilization: 96,
        projectsCompleted: 45,
        teamSatisfaction: 94
      },
      teamMembers: [
        { name: "Operations Team", role: "Full team", avatar: "/api/placeholder/24/24" }
      ],
      tags: ["Completed", "Q4 2024", "Operations"],
      attachments: 12,
      comments: 45,
      lastActivity: "Completed",
      completedDate: "2024-12-28",
      finalReward: "$6,000",
      performanceRating: "Exceeded",
      testimonial: "Outstanding execution and results",
      proofRequired: true,
      proofSubmitted: true,
      proofStatus: "approved"
    },
    {
      id: 4,
      title: "Strategic Partnership Development",
      description: "Establish key partnerships with major gaming organizations",
      category: "Business Development",
      assignedBy: "Board of Directors",
      assignedByAvatar: "/api/placeholder/32/32",
      status: "pending",
      priority: "high",
      startDate: "2025-02-01",
      endDate: "2025-06-30",
      progress: 0,
      reward: "$15,000",
      bonusReward: "$10,000",
      currency: "USD",
      milestones: [
        { name: "Market Research", completed: false, date: "2025-02-15" },
        { name: "Initial Outreach", completed: false, date: "2025-03-01" },
        { name: "First Partnership", completed: false, date: "2025-03-31" },
        { name: "Expansion Phase", completed: false, date: "2025-05-01" },
        { name: "Final Target", completed: false, date: "2025-06-15" }
      ],
      metrics: {
        partnershipsTarget: 5,
        revenueTarget: 500000,
        marketsTarget: 3,
        currentProgress: 0
      },
      teamMembers: [
        { name: "BD Team", role: "To be assigned", avatar: "/api/placeholder/24/24" }
      ],
      tags: ["Strategic", "2025", "Partnerships", "High Value"],
      attachments: 2,
      comments: 5,
      lastActivity: "Not started",
      nextDeadline: "Kickoff Meeting - Feb 1",
      riskLevel: "not_assessed",
      estimatedCompletion: "TBD",
      proofRequired: true,
      proofSubmitted: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const filteredGoals = myGoals.filter(goal => {
    const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.assignedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || goal.status === selectedStatus;
    const matchesCategory = selectedCategory === "all" || goal.category === selectedCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const openProofModal = (goal: any) => {
    setSelectedGoal(goal);
    setShowProofModal(true);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">My Goals</h1>
            <p className="text-white/80 mt-2">Goals assigned to me by my managers and the executive team</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              className="bg-black/50 border-white/20 text-white"
              onClick={() => setLocation("/member/activity-log")}
            >
              <Activity className="w-4 h-4 mr-2" />
              Activity Log
            </Button>
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button className="btn-primary">
              <MessageSquare className="w-4 h-4 mr-2" />
              Message Supervisor
            </Button>
          </div>
        </div>

        {/* My Goals Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {overviewStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 flex items-center ${
                      stat.changeType === 'positive' ? 'text-green-400' : 
                      stat.changeType === 'warning' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {stat.changeType === 'positive' ? <TrendingUp className="w-3 h-3 mr-1" /> : 
                       stat.changeType === 'warning' ? <AlertTriangle className="w-3 h-3 mr-1" /> : 
                       <TrendingDown className="w-3 h-3 mr-1" />}
                      {stat.change}
                    </p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} border border-white/20 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="bg-black border border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                <Input 
                  placeholder="Search my goals..." 
                  className="bg-black/20 border-white/20 text-white pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-3">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Status</option>
                  <option value="pending" className="bg-black text-white">Pending</option>
                  <option value="in_progress" className="bg-black text-white">In Progress</option>
                  <option value="completed" className="bg-black text-white">Completed</option>
                  <option value="overdue" className="bg-black text-white">Overdue</option>
                </select>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Categories</option>
                  <option value="Professional Development" className="bg-black text-white">Professional Development</option>
                  <option value="Business KPIs" className="bg-black text-white">Business KPIs</option>
                  <option value="Management" className="bg-black text-white">Management</option>
                  <option value="Business Development" className="bg-black text-white">Business Development</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Goals List */}
        <div className="space-y-8">
          {filteredGoals.map((goal) => (
            <Card key={goal.id} className="glass-card border border-white/10 hover:border-purple-500/30 transition-all duration-500 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
              
              <CardContent className="p-0 relative">
                {/* Header Section */}
                <div className="p-6 pb-4 border-b border-white/10 bg-gradient-to-r from-purple-500/10 to-blue-500/10">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-2xl font-bold text-white">{goal.title}</h3>
                        <Badge className={`${getStatusColor(goal.status)} backdrop-blur`}>
                          {goal.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                        <Badge className={`${getPriorityColor(goal.priority)} backdrop-blur`}>
                          {goal.priority.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <p className="text-gray-300 text-lg leading-relaxed mb-4">{goal.description}</p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {goal.tags.map((tag, index) => (
                          <span key={index} className="px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs text-gray-300 border border-white/10">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Reward Section */}
                    <div className="text-right ml-6">
                      <div className="glass-card p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                        <p className="text-sm text-gray-400 mb-1">Base Reward</p>
                        <p className="text-2xl font-bold text-green-400">{goal.reward}</p>
                        {goal.bonusReward && (
                          <>
                            <p className="text-xs text-gray-400 mt-2">Bonus Available</p>
                            <p className="text-lg font-semibold text-yellow-400">+{goal.bonusReward}</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Progress & Metrics */}
                    <div className="space-y-6">
                      {/* Progress Section */}
                      <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-semibold flex items-center gap-2">
                            <Activity className="w-4 h-4 text-purple-400" />
                            Overall Progress
                          </h4>
                          <span className="text-2xl font-bold text-white">{goal.progress}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500 relative"
                            style={{ width: `${goal.progress}%` }}
                          >
                            <div className="absolute inset-0 bg-white/20 animate-pulse" />
                          </div>
                        </div>
                        {goal.estimatedCompletion && (
                          <p className="text-xs text-gray-400 mt-2">Est. completion: {goal.estimatedCompletion}</p>
                        )}
                      </div>

                      {/* Key Metrics */}
                      {goal.metrics && (
                        <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                          <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-blue-400" />
                            Key Metrics
                          </h4>
                          <div className="space-y-3">
                            {goal.metrics.hoursCompleted !== undefined && (
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-sm">Hours Progress</span>
                                <span className="text-white font-medium">
                                  {goal.metrics.hoursCompleted}/{goal.metrics.hoursRequired}h
                                </span>
                              </div>
                            )}
                            {goal.metrics.teamSatisfaction !== undefined && (
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-sm">Team Satisfaction</span>
                                <span className="text-white font-medium">{goal.metrics.teamSatisfaction}%</span>
                              </div>
                            )}
                            {goal.metrics.currentMAU !== undefined && (
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-sm">MAU Progress</span>
                                <span className="text-white font-medium">
                                  {(goal.metrics.currentMAU / 1000).toFixed(0)}k / {(goal.metrics.targetMAU / 1000).toFixed(0)}k
                                </span>
                              </div>
                            )}
                            {goal.metrics.currentRevenue !== undefined && (
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-sm">Revenue Progress</span>
                                <span className="text-white font-medium">
                                  ${(goal.metrics.currentRevenue / 1000000).toFixed(1)}M / ${(goal.metrics.targetRevenue / 1000000).toFixed(1)}M
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Risk Level */}
                      {goal.riskLevel && (
                        <div className={`glass-card p-4 border rounded-lg ${
                          goal.riskLevel === 'high' ? 'bg-red-500/10 border-red-500/30' :
                          goal.riskLevel === 'medium' ? 'bg-yellow-500/10 border-yellow-500/30' :
                          goal.riskLevel === 'low' ? 'bg-green-500/10 border-green-500/30' :
                          'bg-white/5 border-white/10'
                        }`}>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-sm">Risk Level</span>
                            <span className={`font-semibold ${
                              goal.riskLevel === 'high' ? 'text-red-400' :
                              goal.riskLevel === 'medium' ? 'text-yellow-400' :
                              goal.riskLevel === 'low' ? 'text-green-400' :
                              'text-gray-400'
                            }`}>
                              {goal.riskLevel.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Middle Column - Milestones */}
                    <div className="space-y-6">
                      <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                        <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                          <Target className="w-4 h-4 text-purple-400" />
                          Milestones
                        </h4>
                        <div className="space-y-3">
                          {goal.milestones.map((milestone, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                milestone.completed 
                                  ? 'bg-green-500/20 border border-green-500/30' 
                                  : 'bg-white/10 border border-white/20'
                              }`}>
                                {milestone.completed ? (
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                ) : (
                                  <div className="w-2 h-2 bg-white/40 rounded-full" />
                                )}
                              </div>
                              <div className="flex-1">
                                <p className={`text-sm ${milestone.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                                  {milestone.name}
                                </p>
                                <p className="text-xs text-gray-500">{milestone.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Next Deadline */}
                      {goal.nextDeadline && (
                        <div className="glass-card p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-yellow-400" />
                            <h4 className="text-white font-semibold">Next Deadline</h4>
                          </div>
                          <p className="text-white">{goal.nextDeadline}</p>
                        </div>
                      )}
                    </div>

                    {/* Right Column - Team & Activity */}
                    <div className="space-y-6">
                      {/* Assigned By */}
                      <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                        <h4 className="text-white font-semibold mb-3">Assigned By</h4>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                            <Trophy className="w-5 h-5 text-purple-400" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{goal.assignedBy}</p>
                            <p className="text-xs text-gray-400">{goal.category}</p>
                          </div>
                        </div>
                      </div>

                      {/* Team Members */}
                      {goal.teamMembers && goal.teamMembers.length > 0 && (
                        <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                          <h4 className="text-white font-semibold mb-3">Team Involved</h4>
                          <div className="space-y-2">
                            {goal.teamMembers.map((member, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                                  <span className="text-xs text-blue-400">{member.name.substring(0, 2)}</span>
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm text-white">{member.name}</p>
                                  <p className="text-xs text-gray-400">{member.role}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Activity Stats */}
                      <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                        <h4 className="text-white font-semibold mb-3">Activity</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                              <FileText className="w-3 h-3" />
                              Attachments
                            </span>
                            <span className="text-white font-medium">{goal.attachments}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm flex items-center gap-1">
                              <MessageSquare className="w-3 h-3" />
                              Comments
                            </span>
                            <span className="text-white font-medium">{goal.comments}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-400 text-sm">Last Activity</span>
                            <span className="text-white text-sm">{goal.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section - Timeline & Actions */}
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-400">
                            {new Date(goal.startDate).toLocaleDateString()} - {new Date(goal.endDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="h-4 w-px bg-white/20" />
                        <span className="text-sm text-gray-400">
                          {Math.ceil((new Date(goal.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days remaining
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {goal.status === 'in_progress' && !goal.proofSubmitted && (
                          <Button
                            onClick={() => openProofModal(goal)}
                            className="btn-primary"
                            size="sm"
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Submit Proof
                          </Button>
                        )}
                        <Button
                          onClick={() => setLocation(`/admin/goal-view/${goal.id}`)}
                          variant="outline"
                          className="glass border-white/10 hover:bg-white/10"
                          size="sm"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredGoals.length === 0 && (
          <Card className="bg-black border border-white/20">
            <CardContent className="p-12 text-center">
              <Target className="w-12 h-12 text-white/20 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No goals found</h3>
              <p className="text-white/60">
                {searchTerm || selectedStatus !== "all" || selectedCategory !== "all"
                  ? "Try adjusting your filters to see more results."
                  : "You don't have any personal goals assigned yet."}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Proof Submission Modal */}
        <Dialog open={showProofModal} onOpenChange={setShowProofModal}>
          <DialogContent className="glass-card border border-white/10 bg-gray-900 max-w-2xl backdrop-blur-xl">
            <DialogHeader className="relative">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent flex items-center">
                <Upload className="w-6 h-6 mr-3 text-purple-400" />
                Submit Proof of Completion
              </DialogTitle>
              <DialogDescription className="text-gray-400 mt-2">
                Provide evidence that you have completed the goal requirements
              </DialogDescription>
            </DialogHeader>
            
            {selectedGoal && (
              <div className="space-y-6 p-6">
                <div className="glass-card p-6 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <h4 className="text-white font-semibold mb-3 text-lg flex items-center">
                    <Target className="w-5 h-5 mr-2 text-purple-400" />
                    Goal: {selectedGoal.title}
                  </h4>
                  <div className="p-4 glass-card bg-white/5 border border-white/10 rounded-lg">
                    <p className="text-gray-300 leading-relaxed">{selectedGoal.description}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-medium mb-3 flex items-center">
                    <MessageSquare className="w-4 h-4 mr-2 text-blue-400" />
                    Proof Description
                  </label>
                  <Textarea
                    placeholder="Describe how you completed the goal requirements..."
                    className="glass bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 transition-all duration-300"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-white font-medium mb-3 flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-emerald-400" />
                    Supporting Documents/Links
                  </label>
                  <div className="glass-card border-2 border-dashed border-white/20 p-6 text-center hover:border-purple-500/50 transition-all duration-300">
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-white font-medium mb-1">Drop files here or click to upload</p>
                    <p className="text-sm text-gray-400">PDF, images, or provide links to evidence</p>
                    <Input
                      placeholder="Or paste a link to evidence..."
                      className="glass bg-white/5 border-white/10 text-white placeholder-gray-500 mt-4"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white font-medium mb-3 flex items-center">
                    <Plus className="w-4 h-4 mr-2 text-yellow-400" />
                    Additional Notes
                  </label>
                  <Textarea
                    placeholder="Any additional information or context..."
                    className="glass bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-purple-500/50 transition-all duration-300"
                    rows={3}
                  />
                </div>
              </div>
            )}
            
            <div className="flex justify-end space-x-3 mt-6 p-6 border-t border-white/10">
              <Button 
                variant="outline" 
                onClick={() => setShowProofModal(false)}
                className="glass border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                Cancel
              </Button>
              <Button 
                className="btn-primary hover:shadow-glow transition-all duration-300"
                onClick={() => setShowProofModal(false)}
              >
                <Upload className="w-4 h-4 mr-2" />
                Submit Proof
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}