import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  DollarSign, 
  TrendingUp,
  Calendar,
  Search,
  Filter,
  MoreHorizontal,
  FileText,
  Eye,
  Edit3,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Handshake,
  MessageSquare,
  Download,
  User,
  Building,
  ArrowRight,
  FileCheck,
  FileX,
  Briefcase,
  Users,
  Video,
  Target,
  UserCheck,
  Zap,
  Shield,
  TrendingDown,
  ChevronRight,
  RefreshCw,
  Receipt,
  MapPin,
  Award,
  Sparkles,
  ExternalLink,
  BarChart3,
  Copy
} from "lucide-react";
import { Link as RouterLink, useLocation } from "wouter";

export default function MyContractsPage() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedTab, setSelectedTab] = useState("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();
  
  // Enhanced stats with more meaningful metrics
  const stats = [
    {
      title: "Active Contracts",
      value: "12",
      change: "+3 this month",
      icon: Handshake,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
      subtitle: "7 brand partnerships"
    },
    {
      title: "Total Annual Value",
      value: "$485,000",
      change: "+23% YoY",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      subtitle: "$40.4k monthly avg"
    },
    {
      title: "Pending Actions",
      value: "5",
      change: "2 urgent",
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
      subtitle: "3 renewals, 2 reviews"
    },
    {
      title: "Compliance Score",
      value: "94%",
      change: "+2 pts",
      icon: Shield,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
      subtitle: "All documents verified"
    }
  ];

  // Enhanced contracts data with comprehensive information
  const contracts = [
    {
      id: 1,
      contractNumber: "MC-2024-001",
      title: "Red Bull Gaming - Title Sponsorship",
      type: "sponsorship",
      counterparty: "Red Bull Gaming",
      counterpartyType: "brand",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 250000,
      monthlyPayment: 20833,
      paidToDate: 125000,
      nextPaymentDate: "2025-02-01",
      startDate: "2024-07-01",
      endDate: "2025-06-30",
      status: "active",
      priority: "high",
      progress: 50,
      milestones: {
        completed: 6,
        total: 12,
        nextMilestone: "Q1 2025 Tournament Appearances",
        nextMilestoneDate: "2025-03-31"
      },
      documents: {
        total: 8,
        signed: 8,
        pending: 0,
        lastUpload: "2025-01-15"
      },
      communications: {
        unread: 2,
        total: 45,
        lastMessage: "2 hours ago"
      },
      compliance: {
        score: 98,
        issues: 0,
        nextReview: "2025-02-15"
      },
      description: "Exclusive title sponsorship including jersey branding, streaming overlays, and tournament appearances",
      tags: ["Gaming", "Esports", "Streaming"],
      kpis: {
        viewership: { target: "5M monthly", current: "4.2M", trend: "up" },
        engagement: { target: "15%", current: "18%", trend: "up" },
        tournaments: { target: "8 events", current: "4 events", trend: "neutral" }
      },
      lastUpdate: "2025-01-29"
    },
    {
      id: 2,
      contractNumber: "MC-2024-002",
      title: "Elite Gaming Academy - Head Coach",
      type: "coaching",
      counterparty: "Elite Gaming Academy",
      counterpartyType: "organization",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 180000,
      monthlyPayment: 15000,
      paidToDate: 90000,
      nextPaymentDate: "2025-02-05",
      startDate: "2024-08-01",
      endDate: "2025-07-31",
      status: "active",
      priority: "high",
      progress: 50,
      milestones: {
        completed: 3,
        total: 6,
        nextMilestone: "Spring Tournament Preparation",
        nextMilestoneDate: "2025-03-01"
      },
      documents: {
        total: 5,
        signed: 5,
        pending: 0,
        lastUpload: "2025-01-10"
      },
      communications: {
        unread: 0,
        total: 28,
        lastMessage: "1 day ago"
      },
      compliance: {
        score: 100,
        issues: 0,
        nextReview: "2025-04-01"
      },
      description: "Head coaching position for professional esports teams with performance bonuses",
      tags: ["Coaching", "Leadership", "Training"],
      kpis: {
        teamRank: { target: "Top 10 NA", current: "Rank #8", trend: "up" },
        playerDevelopment: { target: "85%", current: "92%", trend: "up" },
        winRate: { target: "65%", current: "71%", trend: "up" }
      },
      lastUpdate: "2025-01-28"
    },
    {
      id: 3,
      contractNumber: "MC-2024-003",
      title: "Twitch - Exclusive Streaming Deal",
      type: "content_creator",
      counterparty: "Twitch Interactive",
      counterpartyType: "platform",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 120000,
      monthlyPayment: 10000,
      paidToDate: 30000,
      nextPaymentDate: "2025-02-01",
      startDate: "2024-11-01",
      endDate: "2025-10-31",
      status: "active",
      priority: "high",
      progress: 25,
      milestones: {
        completed: 2,
        total: 12,
        nextMilestone: "500 Stream Hours",
        nextMilestoneDate: "2025-02-28"
      },
      documents: {
        total: 6,
        signed: 5,
        pending: 1,
        lastUpload: "2025-01-25"
      },
      communications: {
        unread: 1,
        total: 35,
        lastMessage: "3 hours ago"
      },
      compliance: {
        score: 95,
        issues: 1,
        nextReview: "2025-03-01"
      },
      description: "Exclusive streaming partnership with subscriber revenue share and sponsorship opportunities",
      tags: ["Streaming", "Content", "Partnership"],
      kpis: {
        avgViewers: { target: "5,000", current: "6,200", trend: "up" },
        streamHours: { target: "160/month", current: "145/month", trend: "neutral" },
        subGrowth: { target: "+20%", current: "+28%", trend: "up" }
      },
      lastUpdate: "2025-01-29"
    },
    {
      id: 4,
      contractNumber: "MC-2024-004",
      title: "SteelSeries - Equipment Sponsorship",
      type: "sponsorship",
      counterparty: "SteelSeries",
      counterpartyType: "brand",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 60000,
      monthlyPayment: 5000,
      paidToDate: 15000,
      nextPaymentDate: "2025-02-15",
      startDate: "2024-11-15",
      endDate: "2025-11-14",
      status: "active",
      priority: "medium",
      progress: 25,
      milestones: {
        completed: 1,
        total: 4,
        nextMilestone: "Product Review Video",
        nextMilestoneDate: "2025-02-10"
      },
      documents: {
        total: 4,
        signed: 4,
        pending: 0,
        lastUpload: "2024-11-10"
      },
      communications: {
        unread: 0,
        total: 18,
        lastMessage: "5 days ago"
      },
      compliance: {
        score: 100,
        issues: 0,
        nextReview: "2025-05-15"
      },
      description: "Gaming peripherals sponsorship with product placement and review requirements",
      tags: ["Equipment", "Sponsorship", "Gaming Gear"],
      kpis: {
        productMentions: { target: "20/month", current: "24/month", trend: "up" },
        socialReach: { target: "500K", current: "620K", trend: "up" },
        contentPieces: { target: "4/quarter", current: "1/quarter", trend: "neutral" }
      },
      lastUpdate: "2025-01-24"
    },
    {
      id: 5,
      contractNumber: "MC-2024-005",
      title: "G2 Esports - Player Transfer",
      type: "player_transfer",
      counterparty: "G2 Esports",
      counterpartyType: "team",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 350000,
      monthlyPayment: 29166,
      paidToDate: 0,
      nextPaymentDate: "2025-03-01",
      startDate: "2025-03-01",
      endDate: "2026-02-28",
      status: "negotiation",
      priority: "high",
      progress: 15,
      milestones: {
        completed: 0,
        total: 5,
        nextMilestone: "Medical Examination",
        nextMilestoneDate: "2025-02-15"
      },
      documents: {
        total: 12,
        signed: 8,
        pending: 4,
        lastUpload: "2025-01-28"
      },
      communications: {
        unread: 3,
        total: 52,
        lastMessage: "30 minutes ago"
      },
      compliance: {
        score: 85,
        issues: 2,
        nextReview: "2025-02-10"
      },
      description: "Professional player transfer to G2 Esports main roster with performance incentives",
      tags: ["Transfer", "Professional", "Esports"],
      kpis: {
        transferFee: { target: "$350K", current: "Negotiating", trend: "neutral" },
        salaryPackage: { target: "$29K/mo", current: "Under Review", trend: "neutral" },
        performanceBonus: { target: "Up to $100K", current: "Pending", trend: "neutral" }
      },
      lastUpdate: "2025-01-29"
    },
    {
      id: 6,
      contractNumber: "MC-2023-018",
      title: "Monster Energy - Brand Ambassador",
      type: "sponsorship",
      counterparty: "Monster Energy",
      counterpartyType: "brand",
      counterpartyLogo: "/api/placeholder/48/48",
      totalValue: 80000,
      monthlyPayment: 0,
      paidToDate: 80000,
      nextPaymentDate: null,
      startDate: "2023-12-01",
      endDate: "2024-11-30",
      status: "expired",
      priority: "low",
      progress: 100,
      milestones: {
        completed: 12,
        total: 12,
        nextMilestone: null,
        nextMilestoneDate: null
      },
      documents: {
        total: 10,
        signed: 10,
        pending: 0,
        lastUpload: "2024-11-25"
      },
      communications: {
        unread: 0,
        total: 68,
        lastMessage: "2 months ago"
      },
      compliance: {
        score: 100,
        issues: 0,
        nextReview: null
      },
      description: "Brand ambassador contract with event appearances and social media requirements",
      tags: ["Energy Drink", "Ambassador", "Events"],
      kpis: {
        eventAppearances: { target: "12 events", current: "12 events", trend: "neutral" },
        socialPosts: { target: "48 posts", current: "52 posts", trend: "up" },
        brandVisibility: { target: "High", current: "Achieved", trend: "neutral" }
      },
      lastUpdate: "2024-11-30"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'expired': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'negotiation': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'terminated': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'sponsorship': return <Award className="w-5 h-5" />;
      case 'coaching': return <Target className="w-5 h-5" />;
      case 'content_creator': return <Video className="w-5 h-5" />;
      case 'player_transfer': return <Users className="w-5 h-5" />;
      case 'consulting': return <UserCheck className="w-5 h-5" />;
      case 'employment': return <Briefcase className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'sponsorship': return 'text-purple-400';
      case 'coaching': return 'text-green-400';
      case 'content_creator': return 'text-blue-400';
      case 'player_transfer': return 'text-orange-400';
      case 'consulting': return 'text-cyan-400';
      case 'employment': return 'text-pink-400';
      default: return 'text-gray-400';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getKpiTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <ChevronRight className="w-4 h-4 text-gray-400" />;
    }
  };

  const filteredContracts = contracts.filter(c => {
    const matchesTab = selectedTab === "all" || c.status === selectedTab;
    const matchesSearch = searchQuery === "" || 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.counterparty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.contractNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const calculateDaysRemaining = (endDate: string) => {
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 rounded-lg border border-gray-800">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Handshake className="w-10 h-10 text-blue-400" />
                My Contracts
              </h1>
              <p className="text-gray-400">Personal contracts, partnerships, and agreements</p>
            </div>
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <Button 
                variant="outline" 
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                onClick={() => setLocation("/admin/analytics")}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button 
                className="bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => setLocation("/admin/contracts/create")}
              >
                <Plus className="w-4 h-4 mr-2" />
                New Contract
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className={`bg-gray-900 border ${stat.borderColor} hover:shadow-lg transition-all duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                    <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                    <div className="flex items-center justify-between mt-3">
                      <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                      <p className="text-xs text-gray-500">{stat.subtitle}</p>
                    </div>
                  </div>
                  <div className={`p-3 ${stat.bgColor} rounded-xl`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs and Search */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full lg:w-auto">
            <TabsList className="bg-gray-900 border border-gray-800">
              <TabsTrigger value="all" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                All ({contracts.length})
              </TabsTrigger>
              <TabsTrigger value="active" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Active ({contracts.filter(c => c.status === 'active').length})
              </TabsTrigger>
              <TabsTrigger value="negotiation" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Negotiation ({contracts.filter(c => c.status === 'negotiation').length})
              </TabsTrigger>
              <TabsTrigger value="expired" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Expired ({contracts.filter(c => c.status === 'expired').length})
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search contracts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Contracts Grid */}
        <div className="grid grid-cols-1 gap-6">
          {filteredContracts.map((contract) => (
            <Card 
              key={contract.id} 
              className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all duration-300 cursor-pointer"
              onClick={() => setLocation(`/admin/contract/${contract.id}`)}
            >
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  {/* Left Section - Contract Info */}
                  <div className="flex-1">
                    <div className="flex items-start gap-4">
                      <img 
                        src={contract.counterpartyLogo} 
                        alt={contract.counterparty}
                        className="w-12 h-12 rounded-lg bg-gray-800"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">{contract.title}</h3>
                          <Badge className={getStatusColor(contract.status)}>
                            {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                          </Badge>
                          <div className={getTypeColor(contract.type)}>
                            {getTypeIcon(contract.type)}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                          <span className="flex items-center gap-1">
                            <FileText className="w-4 h-4" />
                            {contract.contractNumber}
                          </span>
                          <span className="flex items-center gap-1">
                            <Building className="w-4 h-4" />
                            {contract.counterparty}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-300 text-sm mb-4">{contract.description}</p>
                        
                        {/* Tags */}
                        <div className="flex items-center gap-2 mb-4">
                          {contract.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="bg-gray-800/50 border-gray-700 text-gray-300">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* KPIs */}
                        <div className="grid grid-cols-3 gap-4">
                          {Object.entries(contract.kpis).map(([key, kpi]) => (
                            <div key={key} className="bg-gray-800/50 p-3 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                {getKpiTrendIcon(kpi.trend)}
                              </div>
                              <p className="text-sm font-medium text-white">{kpi.current}</p>
                              <p className="text-xs text-gray-500">Target: {kpi.target}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Middle Section - Progress & Milestones */}
                  <div className="lg:w-80 space-y-4">
                    {/* Financial Progress */}
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Contract Value</span>
                        <span className="text-lg font-semibold text-white">{formatCurrency(contract.totalValue)}</span>
                      </div>
                      <Progress value={(contract.paidToDate / contract.totalValue) * 100} className="h-2 mb-2" />
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-500">Paid: {formatCurrency(contract.paidToDate)}</span>
                        <span className="text-gray-500">Remaining: {formatCurrency(contract.totalValue - contract.paidToDate)}</span>
                      </div>
                      {contract.nextPaymentDate && (
                        <div className="mt-3 pt-3 border-t border-gray-800">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-400">Next Payment</span>
                            <span className="text-sm text-white">{formatCurrency(contract.monthlyPayment)}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Due: {new Date(contract.nextPaymentDate).toLocaleDateString()}</p>
                        </div>
                      )}
                    </div>

                    {/* Milestones */}
                    <div className="bg-gray-800/30 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-400">Milestones</span>
                        <span className="text-sm font-medium text-white">{contract.milestones.completed}/{contract.milestones.total}</span>
                      </div>
                      <Progress value={(contract.milestones.completed / contract.milestones.total) * 100} className="h-2 mb-3" />
                      {contract.milestones.nextMilestone && (
                        <div className="space-y-1">
                          <p className="text-xs text-gray-400">Next Milestone:</p>
                          <p className="text-sm text-white">{contract.milestones.nextMilestone}</p>
                          <p className="text-xs text-gray-500">Due: {new Date(contract.milestones.nextMilestoneDate!).toLocaleDateString()}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Section - Quick Stats */}
                  <div className="lg:w-48 space-y-3">
                    {/* Documents */}
                    <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-gray-400">Documents</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">{contract.documents.signed}/{contract.documents.total}</p>
                        {contract.documents.pending > 0 && (
                          <p className="text-xs text-yellow-400">{contract.documents.pending} pending</p>
                        )}
                      </div>
                    </div>

                    {/* Communications */}
                    <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-blue-400" />
                        <span className="text-sm text-gray-400">Messages</span>
                      </div>
                      <div className="text-right">
                        {contract.communications.unread > 0 && (
                          <Badge className="bg-blue-500/20 text-blue-400 text-xs mb-1">
                            {contract.communications.unread} new
                          </Badge>
                        )}
                        <p className="text-xs text-gray-500">{contract.communications.lastMessage}</p>
                      </div>
                    </div>

                    {/* Compliance */}
                    <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-gray-400">Compliance</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-white">{contract.compliance.score}%</p>
                        {contract.compliance.issues > 0 && (
                          <p className="text-xs text-red-400">{contract.compliance.issues} issues</p>
                        )}
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-2 pt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle edit
                        }}
                      >
                        <Edit3 className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle download
                        }}
                      >
                        <Download className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle message
                        }}
                      >
                        <MessageSquare className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        className="bg-blue-500 hover:bg-blue-600 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLocation(`/admin/contract/${contract.id}`);
                        }}
                      >
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Bottom Info */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-800">
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>Last updated: {new Date(contract.lastUpdate).toLocaleDateString()}</span>
                    {contract.status === 'active' && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {calculateDaysRemaining(contract.endDate)} days remaining
                      </span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle more options
                    }}
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredContracts.length === 0 && (
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-12 text-center">
              <FileX className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No contracts found</h3>
              <p className="text-gray-400 mb-6">
                {searchQuery ? `No contracts matching "${searchQuery}"` : "You don't have any contracts yet"}
              </p>
              <Button 
                className="bg-blue-500 hover:bg-blue-600 text-white"
                onClick={() => setLocation("/admin/contracts/create")}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Contract
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  );
}