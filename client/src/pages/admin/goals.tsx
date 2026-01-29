import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Target, 
  Users, 
  Calendar, 
  Filter,
  Search,
  MoreHorizontal,
  CheckCircle,
  Clock,
  AlertTriangle,
  Trophy,
  DollarSign,
  FileText,
  Eye,
  Edit,
  Trash2,
  Bell,
  Download,
  Archive,
  TrendingUp,
  Activity,
  Shield,
  Bookmark,
  BookmarkCheck
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function GoalsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [savedGoalIds, setSavedGoalIds] = useState<number[]>([1, 3]); // Example saved goals

  // Toggle save goal function
  const toggleSaveGoal = (goalId: number) => {
    setSavedGoalIds(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  // Sample data - will be replaced with API calls
  const goalsStats = [
    {
      title: "Total Goals",
      value: "24",
      change: "+3 this month",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Active Goals",
      value: "18",
      change: "75% completion rate",
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Pending Verification",
      value: "7",
      change: "2 urgent",
      icon: Shield,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      title: "Total Rewards",
      value: "$45,250",
      change: "+$8,500 this month",
      icon: Trophy,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    }
  ];

  // Enhanced goals data with comprehensive information
  const goals = [
    {
      id: 1,
      contractId: "CT-000001",
      title: "Stream 100 Hours - Sponsor Partnership",
      type: "Sponsorship Deliverable",
      category: "Sponsorship",
      goalPeriod: "Monthly",
      assignedTo: [
        { name: "Alex Chen", role: "Pro Player", avatar: "/api/placeholder/32/32", id: 1 },
        { name: "Sarah Kim", role: "Content Creator", avatar: "/api/placeholder/32/32", id: 2 }
      ],
      status: "active",
      priority: "high",
      startDate: "2025-01-01",
      endDate: "2025-01-31",
      daysRemaining: 6,
      progress: 85,
      baseCompensation: 5000,
      bonusCompensation: 2000,
      currency: "USD",
      milestones: [
        { name: "25 Hours Streamed", completed: true, date: "2025-01-07", reward: 1250 },
        { name: "50 Hours Streamed", completed: true, date: "2025-01-14", reward: 1250 },
        { name: "75 Hours Streamed", completed: true, date: "2025-01-21", reward: 1250 },
        { name: "100 Hours Streamed", completed: false, date: "2025-01-31", reward: 1250 }
      ],
      metrics: [
        { name: "Stream Hours", current: 85, target: 100, unit: "hours" },
        { name: "Average Viewership", current: 1200, target: 1000, unit: "viewers" },
        { name: "Brand Mentions", current: 342, target: 300, unit: "mentions" },
        { name: "Engagement Rate", current: 8.5, target: 7.0, unit: "%" }
      ],
      dependencies: ["Sponsorship Contract #SP-2025-001"],
      teamAllocation: 2,
      resourceBudget: 3000,
      tags: ["Streaming", "Sponsorship", "Q1 2025", "High Priority"],
      documents: 5,
      comments: 23,
      lastActivity: "1 hour ago",
      riskLevel: "low",
      verificationMethod: "Automated stream tracking + manual review",
      proofSubmitted: true,
      proofStatus: "pending_review"
    },
    {
      id: 2,
      contractId: "CT-000002",
      title: "Tournament Performance - Q1 2025",
      type: "Player Performance",
      category: "Competitive",
      goalPeriod: "Quarterly",
      assignedTo: [
        { name: "Marcus Rodriguez", role: "Pro Player", avatar: "/api/placeholder/32/32", id: 3 }
      ],
      status: "active",
      startDate: "2025-01-01",
      endDate: "2025-03-31",
      daysRemaining: 65,
      progress: 60,
      baseCompensation: 10000,
      bonusCompensation: 5000,
      currency: "USD",
      priority: "high",
      milestones: [
        { name: "First Tournament Win", completed: true, date: "2025-01-15", reward: 2000 },
        { name: "Second Tournament Win", completed: true, date: "2025-01-22", reward: 2000 },
        { name: "Third Tournament Win", completed: true, date: "2025-01-25", reward: 2000 },
        { name: "Fourth Tournament Win", completed: false, date: "2025-02-15", reward: 2000 },
        { name: "Fifth Tournament Win", completed: false, date: "2025-03-15", reward: 2000 }
      ],
      metrics: [
        { name: "Tournament Wins", current: 3, target: 5, unit: "wins" },
        { name: "K/D Ratio", current: 1.8, target: 2.0, unit: "ratio" },
        { name: "Average Placement", current: 2.3, target: 3.0, unit: "position" },
        { name: "Prize Money Earned", current: 18000, target: 25000, unit: "$" }
      ],
      dependencies: ["Player Contract #PC-2025-003", "Team Registration"],
      teamAllocation: 1,
      resourceBudget: 5000,
      tags: ["Tournament", "Competitive", "Q1 2025", "Priority"],
      documents: 8,
      comments: 45,
      lastActivity: "3 hours ago",
      riskLevel: "medium",
      verificationMethod: "Official tournament results + gameplay footage",
      proofSubmitted: false
    },
    {
      id: 3,
      contractId: null,
      title: "Content Creation - Weekly Uploads",
      type: "Custom Organizational Goal",
      goalPeriod: "Weekly",
      assignedTo: ["Emily Foster", "James Wilson"],
      status: "pending",
      startDate: "2025-01-20",
      endDate: "2025-01-27",
      daysRemaining: -2,
      progress: 40,
      baseCompensation: 1500,
      currency: "USD",
      priority: "normal",
      metrics: [
        { name: "Videos Posted", current: 2, target: 5, unit: "videos" },
        { name: "Total Views", current: 15000, target: 25000, unit: "views" }
      ]
    },
    {
      id: 4,
      contractId: "CT-000003",
      title: "Team Training Attendance",
      type: "Partnership Objective",
      goalPeriod: "Monthly",
      assignedTo: ["Team Alpha"],
      status: "completed",
      startDate: "2024-12-01",
      endDate: "2024-12-31",
      daysRemaining: 0,
      progress: 100,
      baseCompensation: 2000,
      currency: "USD",
      priority: "normal",
      metrics: [
        { name: "Training Sessions", current: 20, target: 20, unit: "sessions" },
        { name: "Attendance Rate", current: 95, target: 90, unit: "%" }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'disputed': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Activity className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'overdue': return <AlertTriangle className="w-4 h-4" />;
      case 'disputed': return <Shield className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'normal': return 'text-blue-400';
      case 'low': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getFilteredGoals = () => {
    let goalsToFilter = goals;
    
    // Filter by tab
    if (activeTab === "saved") {
      goalsToFilter = goals.filter(goal => savedGoalIds.includes(goal.id));
    } else if (activeTab === "pending") {
      goalsToFilter = goals.filter(goal => goal.status === "pending");
    } else if (activeTab === "starting") {
      goalsToFilter = goals.filter(goal => goal.status === "starting_soon");
    } else if (activeTab === "active") {
      goalsToFilter = goals.filter(goal => goal.status === "active");
    } else if (activeTab === "ended") {
      goalsToFilter = goals.filter(goal => goal.status === "completed" || goal.status === "ended");
    }
    
    // Apply other filters
    return goalsToFilter.filter(goal => {
      const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           goal.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           goal.assignedTo.some(member => {
                             const name = typeof member === 'string' ? member : member.name;
                             return name.toLowerCase().includes(searchTerm.toLowerCase());
                           });
      const matchesStatus = selectedStatus === "all" || goal.status === selectedStatus;
      const matchesType = selectedType === "all" || goal.type === selectedType;
      const matchesPeriod = selectedPeriod === "all" || goal.goalPeriod.toLowerCase() === selectedPeriod;
      
      return matchesSearch && matchesStatus && matchesType && matchesPeriod;
    });
  };
  
  const filteredGoals = getFilteredGoals();

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Goals - Assign to Team</h1>
            <p className="text-white/80 mt-2">Create and manage goals that you assign to your team members</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              className="whitespace-nowrap"
              onClick={() => window.location.href = "/admin/goals/verification-queue"}
            >
              <Shield className="w-4 h-4" />
              <span className="ml-2">Verification Queue</span>
              <Badge className="ml-2 bg-red-500/20 text-red-400 border-red-500/30">7</Badge>
            </Button>
            <Button 
              className="btn-primary whitespace-nowrap"
              onClick={() => window.location.href = "/admin/goals/create"}
            >
              <Plus className="w-4 h-4" />
              <span className="ml-2">Assign New Goal</span>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {goalsStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-sm text-white/50 mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} border border-white/20 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="bg-black border border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                <Input 
                  placeholder="Search by goal title, type, or assigned member..." 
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
                  <option value="active" className="bg-black text-white">Active</option>
                  <option value="pending" className="bg-black text-white">Pending</option>
                  <option value="completed" className="bg-black text-white">Completed</option>
                  <option value="overdue" className="bg-black text-white">Overdue</option>
                  <option value="disputed" className="bg-black text-white">Disputed</option>
                </select>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Types</option>
                  <option value="Player Performance" className="bg-black text-white">Player Performance</option>
                  <option value="Sponsorship Deliverable" className="bg-black text-white">Sponsorship Deliverable</option>
                  <option value="Custom Organizational Goal" className="bg-black text-white">Custom Goal</option>
                  <option value="Partnership Objective" className="bg-black text-white">Partnership</option>
                </select>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Periods</option>
                  <option value="daily" className="bg-black text-white">Daily</option>
                  <option value="weekly" className="bg-black text-white">Weekly</option>
                  <option value="monthly" className="bg-black text-white">Monthly</option>
                  <option value="quarterly" className="bg-black text-white">Quarterly</option>
                  <option value="yearly" className="bg-black text-white">Yearly</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Dark Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="bg-gradient-to-b from-black to-gray-950 shadow-2xl border border-gray-800">
            <div className="bg-gradient-to-r from-gray-900/80 via-purple-900/20 to-gray-900/80 backdrop-blur-xl">
              <TabsList className="grid w-full grid-cols-6 bg-transparent border-0 h-20 p-0">
                <TabsTrigger 
                  value="all" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-indigo-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-indigo-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-indigo-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">All</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-indigo-500 to-indigo-600 text-white data-[state=active]:from-indigo-400 data-[state=active]:to-indigo-500 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {goals.length}
                  </Badge>
                  {activeTab === 'all' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="saved" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-purple-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-purple-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-purple-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Saved</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-purple-500 to-purple-600 text-white data-[state=active]:from-purple-400 data-[state=active]:to-purple-500 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {savedGoalIds.length}
                  </Badge>
                  {activeTab === 'saved' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="pending" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-amber-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-amber-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-amber-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Pending</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-amber-500 to-orange-500 text-white data-[state=active]:from-amber-400 data-[state=active]:to-orange-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {goals.filter(g => g.status === "pending").length}
                  </Badge>
                  {activeTab === 'pending' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="starting" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-sky-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-sky-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-sky-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Starting</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-sky-500 to-blue-500 text-white data-[state=active]:from-sky-400 data-[state=active]:to-blue-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {goals.filter(g => g.status === "starting_soon").length}
                  </Badge>
                  {activeTab === 'starting' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="active" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-emerald-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-emerald-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-emerald-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Active</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-emerald-500 to-green-500 text-white data-[state=active]:from-emerald-400 data-[state=active]:to-green-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {goals.filter(g => g.status === "active").length}
                  </Badge>
                  {activeTab === 'active' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="ended" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-rose-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-rose-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-rose-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Ended</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-rose-500 to-red-500 text-white data-[state=active]:from-rose-400 data-[state=active]:to-red-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {goals.filter(g => g.status === "completed" || g.status === "ended").length}
                  </Badge>
                  {activeTab === 'ended' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Goals Table */}
          <Card className="bg-black border border-white/20 mt-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">
                  {activeTab === "all" && "All Goals Overview"}
                  {activeTab === "active" && "Active Goals"}
                  {activeTab === "completed" && "Completed Goals"}
                  {activeTab === "saved" && "Saved Goals"}
                </CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="bg-black/50 border-white/20 text-white">
                    <Download className="w-4 h-4" />
                    <span className="ml-2">Export</span>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
            <div className="space-y-8">
              {filteredGoals.map((goal) => (
                <Card key={goal.id} className="glass-card border border-white/10 hover:border-purple-500/30 transition-all duration-500 overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    
                    {/* Header Section */}
                    <div className="p-6 pb-4 border-b border-white/10 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-2xl font-bold text-white">{goal.title}</h3>
                            <Badge className={`${getStatusColor(goal.status)} backdrop-blur`}>
                              {goal.status}
                            </Badge>
                            <Badge className={`${getPriorityColor(goal.priority)} backdrop-blur`}>
                              {goal.priority}
                            </Badge>
                            {savedGoalIds.includes(goal.id) && (
                              <div className="ml-auto">
                                <BookmarkCheck className="w-5 h-5 text-purple-400" />
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-300">
                            <span className="flex items-center gap-1">
                              <FileText className="w-4 h-4 text-gray-400" />
                              {goal.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              {goal.goalPeriod}
                            </span>
                            {goal.category && (
                              <Badge className="bg-white/10 text-white border-white/20">
                                {goal.category}
                              </Badge>
                            )}
                          </div>

                          {/* Tags */}
                          {goal.tags && (
                            <div className="flex flex-wrap gap-2 mt-3">
                              {goal.tags.map((tag, index) => (
                                <span key={index} className="px-3 py-1 bg-white/10 backdrop-blur rounded-full text-xs text-gray-300 border border-white/10">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {/* Compensation Section */}
                        <div className="text-right ml-6">
                          <div className="glass-card p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                            <p className="text-sm text-gray-400 mb-1">Total Value</p>
                            <p className="text-2xl font-bold text-green-400">
                              ${(goal.baseCompensation + (goal.bonusCompensation || 0)).toLocaleString()}
                            </p>
                            {goal.bonusCompensation && (
                              <>
                                <p className="text-xs text-gray-400 mt-2">Base: ${goal.baseCompensation.toLocaleString()}</p>
                                <p className="text-xs text-yellow-400">Bonus: +${goal.bonusCompensation.toLocaleString()}</p>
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
                          {/* Overall Progress */}
                          <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="text-white font-semibold flex items-center gap-2">
                                <Activity className="w-4 h-4 text-purple-400" />
                                Progress
                              </h4>
                              <span className="text-2xl font-bold text-white">{goal.progress}%</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 relative ${
                                  goal.progress >= 100 ? 'bg-gradient-to-r from-green-500 to-green-400' : 
                                  goal.progress >= 75 ? 'bg-gradient-to-r from-blue-500 to-blue-400' : 
                                  goal.progress >= 50 ? 'bg-gradient-to-r from-yellow-500 to-yellow-400' : 
                                  'bg-gradient-to-r from-red-500 to-red-400'
                                }`}
                                style={{ width: `${Math.min(goal.progress, 100)}%` }}
                              >
                                <div className="absolute inset-0 bg-white/20 animate-pulse" />
                              </div>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                              {goal.daysRemaining > 0 ? `${goal.daysRemaining} days remaining` : 
                               goal.daysRemaining === 0 ? 'Due today' : 
                               `${Math.abs(goal.daysRemaining)} days overdue`}
                            </p>
                          </div>

                          {/* Key Metrics */}
                          {goal.metrics && (
                            <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-blue-400" />
                                Key Metrics
                              </h4>
                              <div className="space-y-3">
                                {goal.metrics.map((metric, index) => (
                                  <div key={index}>
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-gray-400 text-sm">{metric.name}</span>
                                      <span className="text-white text-sm font-medium">
                                        {metric.current}/{metric.target} {metric.unit}
                                      </span>
                                    </div>
                                    <div className="w-full bg-white/10 rounded-full h-2">
                                      <div 
                                        className={`h-2 rounded-full transition-all ${
                                          (metric.current / metric.target * 100) >= 100 ? 'bg-green-500' : 
                                          (metric.current / metric.target * 100) >= 75 ? 'bg-blue-500' : 
                                          (metric.current / metric.target * 100) >= 50 ? 'bg-yellow-500' : 
                                          'bg-red-500'
                                        }`}
                                        style={{ width: `${Math.min((metric.current / metric.target) * 100, 100)}%` }}
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Middle Column - Milestones & Team */}
                        <div className="space-y-6">
                          {/* Milestones */}
                          {goal.milestones && (
                            <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                              <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <Target className="w-4 h-4 text-purple-400" />
                                Milestones
                              </h4>
                              <div className="space-y-3">
                                {goal.milestones.slice(0, 4).map((milestone, index) => (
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
                                      <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span>{milestone.date}</span>
                                        {milestone.reward && <span className="text-green-400">+${milestone.reward}</span>}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Assigned Team */}
                          <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                            <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                              <Users className="w-4 h-4 text-blue-400" />
                              Assigned To
                            </h4>
                            <div className="space-y-2">
                              {goal.assignedTo.map((member: any, index) => {
                                const memberData = typeof member === 'string' 
                                  ? { name: member, role: 'Team Member', avatar: '', id: index }
                                  : member;
                                  
                                return (
                                  <div key={index} className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                                      <span className="text-sm text-purple-400 font-semibold">
                                        {memberData.name.split(' ').map((n: string) => n[0]).join('')}
                                      </span>
                                    </div>
                                    <div>
                                      <p className="text-white font-medium">{memberData.name}</p>
                                      <p className="text-xs text-gray-400">{memberData.role}</p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Right Column - Details & Actions */}
                        <div className="space-y-6">
                          {/* Details */}
                          <div className="glass-card p-4 bg-white/5 border border-white/10 rounded-lg">
                            <h4 className="text-white font-semibold mb-3">Details</h4>
                            <div className="space-y-2">
                              {goal.contractId && (
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-400 text-sm">Contract</span>
                                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                                    {goal.contractId}
                                  </Badge>
                                </div>
                              )}
                              {goal.resourceBudget && (
                                <div className="flex justify-between items-center">
                                  <span className="text-gray-400 text-sm">Budget</span>
                                  <span className="text-white font-medium">${goal.resourceBudget.toLocaleString()}</span>
                                </div>
                              )}
                              {goal.verificationMethod && (
                                <div className="mt-3">
                                  <p className="text-gray-400 text-sm mb-1">Verification</p>
                                  <p className="text-white text-xs">{goal.verificationMethod}</p>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Risk & Status */}
                          {goal.riskLevel && (
                            <div className={`glass-card p-4 border rounded-lg ${
                              goal.riskLevel === 'high' ? 'bg-red-500/10 border-red-500/30' :
                              goal.riskLevel === 'medium' ? 'bg-yellow-500/10 border-yellow-500/30' :
                              'bg-green-500/10 border-green-500/30'
                            }`}>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-400 text-sm">Risk Level</span>
                                <span className={`font-semibold ${
                                  goal.riskLevel === 'high' ? 'text-red-400' :
                                  goal.riskLevel === 'medium' ? 'text-yellow-400' :
                                  'text-green-400'
                                }`}>
                                  {goal.riskLevel.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="space-y-2">
                            <Button
                              onClick={() => window.location.href = `/admin/goals/${goal.id}`}
                              className="w-full btn-primary"
                              size="sm"
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="w-full glass border-white/10 hover:bg-white/10" size="sm">
                                  <MoreHorizontal className="w-4 h-4 mr-2" />
                                  More Actions
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="glass-card bg-gray-900 border-white/20">
                                <DropdownMenuItem 
                                  className="text-white hover:bg-white/10"
                                  onClick={() => window.location.href = `/admin/goals/${goal.id}/edit`}
                                >
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit Goal
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  className="text-white hover:bg-white/10"
                                  onClick={() => toggleSaveGoal(goal.id)}
                                >
                                  {savedGoalIds.includes(goal.id) ? (
                                    <>
                                      <BookmarkCheck className="mr-2 h-4 w-4 text-purple-400" />
                                      Unsave Goal
                                    </>
                                  ) : (
                                    <>
                                      <Bookmark className="mr-2 h-4 w-4" />
                                      Save Goal
                                    </>
                                  )}
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-white hover:bg-white/10">
                                  <Bell className="mr-2 h-4 w-4" />
                                  Send Reminder
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-white hover:bg-white/10">
                                  <Archive className="mr-2 h-4 w-4" />
                                  Archive
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400 hover:bg-red-500/10">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>

                      {/* Bottom Timeline */}
                      <div className="mt-6 pt-6 border-t border-white/10">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              <span className="text-sm text-gray-400">
                                {new Date(goal.startDate).toLocaleDateString()} - {new Date(goal.endDate).toLocaleDateString()}
                              </span>
                            </div>
                            {goal.dependencies && goal.dependencies.length > 0 && (
                              <>
                                <div className="h-4 w-px bg-white/20" />
                                <span className="text-sm text-gray-400">
                                  Dependencies: {goal.dependencies.join(', ')}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredGoals.length === 0 && (
              <div className="text-center py-12">
                {activeTab === "saved" ? (
                  <>
                    <Bookmark className="w-12 h-12 text-purple-400/40 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No saved goals yet</h3>
                    <p className="text-white/60 mb-4">
                      Save important goals to quickly access them later. Look for the bookmark icon in the actions menu.
                    </p>
                  </>
                ) : (
                  <>
                    <Target className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No goals found</h3>
                    <p className="text-white/60 mb-4">
                      {searchTerm || selectedStatus !== "all" || selectedType !== "all" || selectedPeriod !== "all"
                        ? "Try adjusting your filters to see more results."
                        : "Start by assigning your first goal to track team performance."}
                    </p>
                    <Button 
                      className="btn-primary"
                      onClick={() => window.location.href = "/admin/goals/create"}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Assign First Goal
                    </Button>
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
        </Tabs>
      </div>
    </AdminLayout>
  );
}