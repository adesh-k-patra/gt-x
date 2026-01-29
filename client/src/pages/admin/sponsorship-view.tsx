import { useState } from "react";
import { useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogFooter, DialogBody } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToastNotification, toastPresets } from "@/hooks/use-toast-notification";
import { 
  ArrowLeft,
  Edit3,
  FileText,
  Upload,
  Download,
  MessageSquare,
  Calendar,
  DollarSign,
  Target,
  CheckCircle,
  Clock,
  AlertCircle,
  Building,
  Mail,
  Phone,
  Globe,
  Plus,
  Trash2,
  ExternalLink,
  Flag,
  Users,
  TrendingUp,
  Award,
  Handshake,
  CircleDollarSign,
  Activity,
  BarChart3,
  PieChart,
  Zap,
  Shield,
  Star,
  Trophy,
  Crown,
  Flame,
  Timer,
  CalendarCheck,
  UserCheck,
  Send,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Briefcase,
  Package,
  CheckCircle2,
  XCircle,
  Info,
  Link as LinkIcon,
  MoreVertical,
  Eye
} from "lucide-react";
import { Link } from "wouter";
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar } from "recharts";

export default function SponsorshipViewPage() {
  const [, params] = useRoute("/admin/sponsorship/:id");
  const sponsorshipId = params?.id;
  
  const [activeTab, setActiveTab] = useState("overview");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDocumentDialogOpen, setIsDocumentDialogOpen] = useState(false);
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [isProgressDialogOpen, setIsProgressDialogOpen] = useState(false);
  const { showToast } = useToastNotification();

  // Mock data - in real app this would come from API
  const sponsorship = {
    id: parseInt(sponsorshipId || "1"),
    sponsorName: "GameTech Industries",
    industry: "Gaming Hardware",
    website: "https://gametech.com",
    tier: "diamond",
    brandContact: "Sarah Johnson",
    brandEmail: "sarah@gametech.com",
    brandPhone: "+1 (555) 123-4567",
    brandWebsite: "https://gametech.com",
    contractId: "GTI-2024-001",
    totalAmount: 125000,
    monthlyPayment: 10416,
    currency: "USD",
    startDate: "2024-01-15",
    endDate: "2024-12-15",
    status: "active",
    category: "Hardware",
    priority: "high",
    progressPercentage: 78,
    performanceScore: 92,
    roi: 285,
    engagementRate: 4.8,
    satisfactionScore: 94,
    description: "Premium gaming hardware sponsorship including exclusive peripherals and streaming equipment. This partnership focuses on product placement, content creation, and tournament participation with comprehensive brand integration across all team activities.",
    goals: [
      { id: 1, goal: "Monthly streaming minimum 100 hours", completed: true },
      { id: 2, goal: "Tournament participation (minimum 3 events)", completed: true },
      { id: 3, goal: "Social media promotion (weekly posts)", completed: false },
      { id: 4, goal: "Product review videos (monthly)", completed: true },
      { id: 5, goal: "Unboxing content for new releases", completed: false },
      { id: 6, goal: "Community engagement events", completed: false }
    ],
    deliverables: [
      { id: 1, name: "Twitch overlay integration", status: "completed", dueDate: "2024-02-15" },
      { id: 2, name: "YouTube content creation", status: "in-progress", dueDate: "2024-12-01" },
      { id: 3, name: "Event appearances", status: "in-progress", dueDate: "2024-11-30" },
      { id: 4, name: "Social media campaigns", status: "pending", dueDate: "2024-12-15" },
      { id: 5, name: "Product demonstrations", status: "completed", dueDate: "2024-06-30" },
      { id: 6, name: "Brand testimonials", status: "pending", dueDate: "2024-12-01" }
    ],
    kpis: [
      { name: "Stream Hours", target: 100, current: 92, unit: "hrs/month" },
      { name: "Social Reach", target: 500000, current: 478000, unit: "impressions" },
      { name: "Engagement Rate", target: 5, current: 4.8, unit: "%" },
      { name: "Content Pieces", target: 8, current: 7, unit: "videos/month" },
      { name: "Tournament Wins", target: 3, current: 2, unit: "victories" },
      { name: "Brand Mentions", target: 50, current: 48, unit: "posts/month" }
    ],
    paymentTerms: "Monthly payment on 1st of each month via wire transfer. 50% upfront, remaining distributed monthly.",
    nextMilestone: "Q3 Review Meeting - July 15, 2024",
    nextPaymentDate: "2024-07-01",
    totalPaid: 62500,
    totalPending: 62500,
    createdAt: "2024-01-10",
    lastUpdate: "2 hours ago"
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'title': return 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-500';
      case 'diamond': return 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-blue-500';
      case 'gold': return 'bg-gradient-to-r from-yellow-600 to-amber-600 text-white border-yellow-500';
      case 'silver': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white border-gray-400';
      case 'bronze': return 'bg-gradient-to-r from-orange-600 to-red-600 text-white border-orange-500';
      case 'custom': return 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'title': return <Crown className="w-6 h-6" />;
      case 'diamond': return <Trophy className="w-6 h-6" />;
      case 'gold': return <Award className="w-6 h-6" />;
      case 'silver': return <Shield className="w-6 h-6" />;
      case 'bronze': return <Star className="w-6 h-6" />;
      case 'custom': return <Sparkles className="w-6 h-6" />;
      default: return <Award className="w-6 h-6" />;
    }
  };

  const documents = [
    {
      id: 1,
      fileName: "Master_Agreement_GTI_2024.pdf",
      documentType: "contract",
      description: "Primary sponsorship agreement with terms and conditions",
      uploadedBy: "John Doe",
      uploadedAt: "2024-01-10",
      fileSize: "2.4 MB",
      fileUrl: "#",
      signed: true
    },
    {
      id: 2,
      fileName: "Brand_Guidelines_GameTech.pdf",
      documentType: "brand",
      description: "Brand usage guidelines and asset specifications",
      uploadedBy: "Sarah Johnson",
      uploadedAt: "2024-01-12",
      fileSize: "8.1 MB",
      fileUrl: "#",
      signed: false
    },
    {
      id: 3,
      fileName: "Q1_Performance_Report.xlsx",
      documentType: "report",
      description: "First quarter performance metrics and KPI analysis",
      uploadedBy: "Mike Chen",
      uploadedAt: "2024-04-05",
      fileSize: "1.2 MB",
      fileUrl: "#",
      signed: false
    },
    {
      id: 4,
      fileName: "Amendment_01_Payment_Terms.pdf",
      documentType: "amendment",
      description: "Updated payment schedule and bonus structure",
      uploadedBy: "John Doe",
      uploadedAt: "2024-03-20",
      fileSize: "856 KB",
      fileUrl: "#",
      signed: true
    }
  ];

  const notes = [
    {
      id: 1,
      author: "John Doe",
      date: "2024-06-20",
      time: "2:30 PM",
      content: "Discussed Q3 objectives with brand contact. They're happy with current performance and interested in extending the partnership.",
      type: "meeting",
      priority: "medium"
    },
    {
      id: 2,
      author: "Sarah Johnson",
      date: "2024-06-18",
      time: "10:15 AM",
      content: "Requested additional product placement in upcoming tournament streams. Will provide new equipment by month end.",
      type: "request",
      priority: "high"
    },
    {
      id: 3,
      author: "Mike Chen",
      date: "2024-06-15",
      time: "4:45 PM",
      content: "Social media metrics exceeded expectations. Consider increasing content frequency for better engagement.",
      type: "insight",
      priority: "low"
    }
  ];

  // Performance data for charts
  const performanceData = [
    { month: 'Jan', reach: 380000, engagement: 4.2, content: 6 },
    { month: 'Feb', reach: 420000, engagement: 4.5, content: 7 },
    { month: 'Mar', reach: 450000, engagement: 4.6, content: 8 },
    { month: 'Apr', reach: 465000, engagement: 4.7, content: 7 },
    { month: 'May', reach: 478000, engagement: 4.8, content: 8 },
    { month: 'Jun', reach: 492000, engagement: 4.9, content: 7 }
  ];

  const kpiRadarData = sponsorship.kpis.map(kpi => ({
    metric: kpi.name,
    value: (kpi.current / kpi.target) * 100,
    fullMark: 100
  }));

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'contract': return <FileText className="w-4 h-4" />;
      case 'brand': return <Briefcase className="w-4 h-4" />;
      case 'report': return <BarChart3 className="w-4 h-4" />;
      case 'amendment': return <Edit3 className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getNoteIcon = (type: string) => {
    switch (type) {
      case 'meeting': return <Users className="w-4 h-4" />;
      case 'request': return <MessageSquare className="w-4 h-4" />;
      case 'insight': return <Activity className="w-4 h-4" />;
      default: return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'in-progress': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-orange-400" />;
      default: return <Info className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <Link href="/admin/my-sponsors">
              <Button variant="ghost" className="glass mb-4 hover:bg-white/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Sponsors
              </Button>
            </Link>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-20 h-20 glass-card bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                {getTierIcon(sponsorship.tier)}
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{sponsorship.sponsorName}</h1>
                <div className="flex items-center space-x-3">
                  <Badge className={getTierColor(sponsorship.tier)} variant="outline">
                    {sponsorship.tier.toUpperCase()} PARTNER
                  </Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                    {sponsorship.status.toUpperCase()}
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-gray-300">
                    {sponsorship.category}
                  </Badge>
                  <span className="text-gray-400 text-sm">ID: {sponsorship.contractId}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-400 mb-4">{sponsorship.description}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="glass-card p-3 bg-white/5 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Performance</p>
                    <p className="text-xl font-bold text-white">{sponsorship.performanceScore}%</p>
                  </div>
                  <Activity className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div className="glass-card p-3 bg-white/5 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">ROI</p>
                    <p className="text-xl font-bold text-purple-400">{sponsorship.roi}%</p>
                  </div>
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <div className="glass-card p-3 bg-white/5 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Engagement</p>
                    <p className="text-xl font-bold text-blue-400">{sponsorship.engagementRate}%</p>
                  </div>
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <div className="glass-card p-3 bg-white/5 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Satisfaction</p>
                    <p className="text-xl font-bold text-yellow-400">{sponsorship.satisfactionScore}%</p>
                  </div>
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            <div className="glass-card p-4 bg-white/5 border border-white/10">
              <p className="text-sm text-gray-400 mb-2">Contract Value</p>
              <p className="text-3xl font-bold text-white">${sponsorship.totalAmount.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">${sponsorship.monthlyPayment.toLocaleString()}/month</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button className="glass bg-white/10 hover:bg-white/20">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" className="glass border border-white/10">
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button variant="ghost" className="glass">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="glass bg-white/5 border border-white/10">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="notes">Notes & Activity</TabsTrigger>
            <TabsTrigger value="goals">Goals & KPIs</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Contact Information */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <UserCheck className="w-5 h-5 mr-2 text-blue-400" />
                  Brand Contact
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-400">Contact Person</p>
                    <p className="text-white font-medium">{sponsorship.brandContact}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <a href={`mailto:${sponsorship.brandEmail}`} className="text-blue-400 hover:text-blue-300 flex items-center">
                      {sponsorship.brandEmail}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-white">{sponsorship.brandPhone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Website</p>
                    <a href={sponsorship.brandWebsite} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 flex items-center">
                      {sponsorship.brandWebsite}
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Contract Details */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-purple-400" />
                  Contract Details
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p className="text-white font-medium">12 months</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Start Date</p>
                    <p className="text-white">{new Date(sponsorship.startDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">End Date</p>
                    <p className="text-white">{new Date(sponsorship.endDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Payment Terms</p>
                    <p className="text-white text-sm">{sponsorship.paymentTerms}</p>
                  </div>
                </div>
              </div>

              {/* Progress Overview */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-emerald-400" />
                  Progress Overview
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Overall Progress</span>
                      <span className="text-sm text-white font-medium">{sponsorship.progressPercentage}%</span>
                    </div>
                    <Progress value={sponsorship.progressPercentage} className="h-2 bg-white/10" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Goals Completed</span>
                      <span className="text-sm text-white font-medium">
                        {sponsorship.goals.filter(g => g.completed).length}/{sponsorship.goals.length}
                      </span>
                    </div>
                    <Progress 
                      value={(sponsorship.goals.filter(g => g.completed).length / sponsorship.goals.length) * 100} 
                      className="h-2 bg-white/10" 
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-400">Deliverables</span>
                      <span className="text-sm text-white font-medium">
                        {sponsorship.deliverables.filter(d => d.status === 'completed').length}/{sponsorship.deliverables.length}
                      </span>
                    </div>
                    <Progress 
                      value={(sponsorship.deliverables.filter(d => d.status === 'completed').length / sponsorship.deliverables.length) * 100} 
                      className="h-2 bg-white/10" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Milestones */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-yellow-400" />
                Upcoming Milestones
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-4 bg-yellow-500/10 border border-yellow-500/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <CalendarCheck className="w-5 h-5 text-yellow-400" />
                    <p className="text-sm text-yellow-400 font-medium">Next Milestone</p>
                  </div>
                  <p className="text-white font-medium">{sponsorship.nextMilestone}</p>
                </div>
                <div className="glass-card p-4 bg-emerald-500/10 border border-emerald-500/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <CircleDollarSign className="w-5 h-5 text-emerald-400" />
                    <p className="text-sm text-emerald-400 font-medium">Next Payment</p>
                  </div>
                  <p className="text-white font-medium">{sponsorship.nextPaymentDate}</p>
                  <p className="text-sm text-gray-400">${sponsorship.monthlyPayment.toLocaleString()}</p>
                </div>
                <div className="glass-card p-4 bg-blue-500/10 border border-blue-500/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <Trophy className="w-5 h-5 text-blue-400" />
                    <p className="text-sm text-blue-400 font-medium">Next Event</p>
                  </div>
                  <p className="text-white font-medium">Summer Championship</p>
                  <p className="text-sm text-gray-400">August 15-20, 2024</p>
                </div>
              </div>
            </div>

            {/* Deliverables Status */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-purple-400" />
                Deliverables Status
              </h3>
              <div className="space-y-3">
                {sponsorship.deliverables.map((deliverable) => (
                  <div key={deliverable.id} className="flex items-center justify-between p-3 glass-card bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(deliverable.status)}
                      <div>
                        <p className="text-white font-medium">{deliverable.name}</p>
                        <p className="text-xs text-gray-400">Due: {deliverable.dueDate}</p>
                      </div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={
                        deliverable.status === 'completed' ? 'border-emerald-500/30 text-emerald-400' :
                        deliverable.status === 'in-progress' ? 'border-yellow-500/30 text-yellow-400' :
                        'border-orange-500/30 text-orange-400'
                      }
                    >
                      {deliverable.status.replace('-', ' ')}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Social Media Performance */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-6">Social Media Performance</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="month" stroke="#94A3B8" />
                      <YAxis stroke="#94A3B8" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="reach" 
                        stroke="#8B5CF6" 
                        fillOpacity={1} 
                        fill="url(#colorReach)" 
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* KPI Radar Chart */}
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-6">KPI Achievement</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={kpiRadarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="metric" stroke="#94A3B8" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#94A3B8" />
                      <Radar name="Achievement" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                          border: '1px solid rgba(255,255,255,0.1)'
                        }} 
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* KPI Details */}
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Detailed KPI Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {sponsorship.kpis.map((kpi, index) => (
                  <div key={index} className="glass-card p-4 bg-white/5 border border-white/10">
                    <p className="text-sm text-gray-400 mb-2">{kpi.name}</p>
                    <p className="text-2xl font-bold text-white mb-1">
                      {kpi.current}
                      <span className="text-sm text-gray-400 font-normal">/{kpi.target}</span>
                    </p>
                    <p className="text-xs text-gray-500">{kpi.unit}</p>
                    <div className="mt-2">
                      <Progress value={(kpi.current / kpi.target) * 100} className="h-1 bg-white/10" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Financials Tab */}
          <TabsContent value="financials" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <CircleDollarSign className="w-5 h-5 mr-2 text-emerald-400" />
                  Financial Summary
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total Contract</span>
                    <span className="text-xl font-bold text-white">${sponsorship.totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Amount Paid</span>
                    <span className="text-xl font-bold text-emerald-400">${sponsorship.totalPaid.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Pending Amount</span>
                    <span className="text-xl font-bold text-yellow-400">${sponsorship.totalPending.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Monthly Payment</span>
                      <span className="text-lg font-medium text-white">${sponsorship.monthlyPayment.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
                  ROI Metrics
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Return on Investment</span>
                    <span className="text-xl font-bold text-purple-400">{sponsorship.roi}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Engagement Rate</span>
                    <span className="text-xl font-bold text-blue-400">{sponsorship.engagementRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Conversion Value</span>
                    <span className="text-xl font-bold text-white">$42,500</span>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Est. Annual Value</span>
                      <span className="text-lg font-medium text-white">$156,000</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-yellow-400" />
                  Payment Schedule
                </h3>
                <div className="space-y-3">
                  <div className="p-3 glass-card bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">June Payment</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Paid on June 1, 2024</p>
                  </div>
                  <div className="p-3 glass-card bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white">July Payment</span>
                      <Clock className="w-4 h-4 text-yellow-400" />
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Due on July 1, 2024</p>
                  </div>
                  <div className="p-3 glass-card bg-white/5 border border-white/10 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">August Payment</span>
                      <Timer className="w-4 h-4 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Scheduled for Aug 1, 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Contract Documents</h3>
              <Dialog open={isDocumentDialogOpen} onOpenChange={setIsDocumentDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="glass bg-white/10 hover:bg-white/20">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Document
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border border-white/10 bg-gray-900">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-white flex items-center">
                      <Upload className="w-5 h-5 mr-2 text-blue-400" />
                      Upload New Document
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Add a new document to this sponsorship
                    </DialogDescription>
                  </DialogHeader>
                  <DialogBody className="space-y-4">
                    <div>
                      <Label htmlFor="docType" className="text-white">Document Type</Label>
                      <Select>
                        <SelectTrigger className="glass bg-white/5 border-white/10">
                          <SelectValue placeholder="Select document type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="contract">Contract</SelectItem>
                          <SelectItem value="amendment">Amendment</SelectItem>
                          <SelectItem value="report">Report</SelectItem>
                          <SelectItem value="brand">Brand Guidelines</SelectItem>
                          <SelectItem value="invoice">Invoice</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="description" className="text-white">Description</Label>
                      <Textarea 
                        id="description"
                        placeholder="Brief description of the document"
                        className="glass bg-white/5 border-white/10"
                      />
                    </div>
                    <div className="glass-card border-2 border-dashed border-white/20 p-8 text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-white font-medium mb-1">Drop files here or click to upload</p>
                      <p className="text-sm text-gray-400">PDF, DOC, DOCX, XLS, XLSX up to 10MB</p>
                    </div>
                  </DialogBody>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDocumentDialogOpen(false)} className="glass border-white/10">
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => {
                        setIsDocumentDialogOpen(false);
                        showToast({
                          title: 'Document Uploaded',
                          description: 'The document has been uploaded successfully',
                          type: 'success'
                        });
                      }}
                      className="btn-primary"
                    >
                      Upload
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {documents.map((doc) => (
                <div key={doc.id} className="glass-card p-4 border border-white/10 hover:border-white/30 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 glass-card bg-white/5 rounded-lg">
                        {getDocumentIcon(doc.documentType)}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-medium flex items-center">
                          {doc.fileName}
                          {doc.signed && (
                            <Badge className="ml-2 bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                              Signed
                            </Badge>
                          )}
                        </h4>
                        <p className="text-sm text-gray-400 mt-1">{doc.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                          <span>Uploaded by {doc.uploadedBy}</span>
                          <span>•</span>
                          <span>{doc.uploadedAt}</span>
                          <span>•</span>
                          <span>{doc.fileSize}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="glass hover:bg-white/10 text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Notes Tab */}
          <TabsContent value="notes" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Notes & Communication</h3>
              <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="glass bg-white/10 hover:bg-white/20">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Note
                  </Button>
                </DialogTrigger>
                <DialogContent className="glass-card border border-white/10 bg-gray-900">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-white flex items-center">
                      <MessageSquare className="w-5 h-5 mr-2 text-blue-400" />
                      Add New Note
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Record important information about this sponsorship
                    </DialogDescription>
                  </DialogHeader>
                  <DialogBody className="space-y-4">
                    <div>
                      <Label htmlFor="noteType" className="text-white">Note Type</Label>
                      <Select>
                        <SelectTrigger className="glass bg-white/5 border-white/10">
                          <SelectValue placeholder="Select note type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="meeting">Meeting Notes</SelectItem>
                          <SelectItem value="request">Brand Request</SelectItem>
                          <SelectItem value="insight">Performance Insight</SelectItem>
                          <SelectItem value="update">Status Update</SelectItem>
                          <SelectItem value="issue">Issue/Concern</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="priority" className="text-white">Priority</Label>
                      <Select>
                        <SelectTrigger className="glass bg-white/5 border-white/10">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="noteContent" className="text-white">Note Content</Label>
                      <Textarea 
                        id="noteContent"
                        placeholder="Enter your note here..."
                        className="glass bg-white/5 border-white/10 min-h-[120px]"
                      />
                    </div>
                  </DialogBody>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsNoteDialogOpen(false)} className="glass border-white/10">
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => {
                        setIsNoteDialogOpen(false);
                        showToast({
                          title: 'Note Added',
                          description: 'Your note has been saved successfully',
                          type: 'success'
                        });
                      }}
                      className="btn-primary"
                    >
                      Save Note
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-4">
              {notes.map((note) => (
                <div key={note.id} className="glass-card p-4 border border-white/10 hover:border-white/30 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 glass-card rounded-lg ${
                        note.priority === 'high' ? 'bg-red-500/10' :
                        note.priority === 'medium' ? 'bg-yellow-500/10' :
                        'bg-blue-500/10'
                      }`}>
                        {getNoteIcon(note.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <p className="text-white font-medium">{note.author}</p>
                          <span className="text-gray-400">•</span>
                          <span className="text-sm text-gray-400">{note.date} at {note.time}</span>
                          <Badge 
                            variant="outline" 
                            className={
                              note.priority === 'high' ? 'border-red-500/30 text-red-400' :
                              note.priority === 'medium' ? 'border-yellow-500/30 text-yellow-400' :
                              'border-blue-500/30 text-blue-400'
                            }
                          >
                            {note.priority}
                          </Badge>
                        </div>
                        <p className="text-gray-300">{note.content}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Goals & KPIs Tab */}
          <TabsContent value="goals" className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Goals & Key Performance Indicators</h3>
              <Button 
                className="glass bg-white/10 hover:bg-white/20"
                onClick={() => setIsProgressDialogOpen(true)}
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Update Progress
              </Button>
            </div>

            {/* Goals Checklist */}
            <div className="glass-card p-6 border border-white/10">
              <h4 className="text-white font-medium mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-yellow-400" />
                Sponsorship Goals
              </h4>
              <div className="space-y-3">
                {sponsorship.goals.map((goal) => (
                  <div key={goal.id} className="flex items-center space-x-3 p-3 glass-card bg-white/5 rounded-lg">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      goal.completed ? 'bg-emerald-500' : 'bg-white/20'
                    }`}>
                      {goal.completed && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                    <p className={`flex-1 ${goal.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                      {goal.goal}
                    </p>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="glass hover:bg-white/10"
                      onClick={() => {
                        showToast({
                          title: 'Goal Updated',
                          description: `${goal.goal} status changed`,
                          type: 'info'
                        });
                      }}
                    >
                      {goal.completed ? 'Undo' : 'Complete'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sponsorship.kpis.map((kpi, index) => (
                <div key={index} className="glass-card p-6 border border-white/10 hover:border-white/30 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h5 className="text-white font-medium">{kpi.name}</h5>
                    <div className={`p-2 rounded-lg ${
                      (kpi.current / kpi.target) >= 1 ? 'bg-emerald-500/10' :
                      (kpi.current / kpi.target) >= 0.8 ? 'bg-yellow-500/10' :
                      'bg-red-500/10'
                    }`}>
                      {(kpi.current / kpi.target) >= 1 ? 
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" /> :
                        (kpi.current / kpi.target) >= 0.8 ?
                        <Clock className="w-5 h-5 text-yellow-400" /> :
                        <AlertCircle className="w-5 h-5 text-red-400" />
                      }
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-white">
                      {kpi.current}
                      <span className="text-lg text-gray-400 font-normal">/{kpi.target}</span>
                    </p>
                    <p className="text-sm text-gray-400">{kpi.unit}</p>
                  </div>
                  <Progress value={(kpi.current / kpi.target) * 100} className="h-2 bg-white/10" />
                  <p className="text-xs text-gray-400 mt-2">
                    {Math.round((kpi.current / kpi.target) * 100)}% of target achieved
                  </p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Update Progress Dialog */}
      <Dialog open={isProgressDialogOpen} onOpenChange={setIsProgressDialogOpen}>
        <DialogContent className="glass-card border border-white/10 bg-gray-900 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center">
              <Activity className="w-5 h-5 mr-2 text-blue-400" />
              Update Progress
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Update KPIs and track sponsorship progress
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="space-y-4">
            {sponsorship.kpis.map((kpi, index) => (
              <div key={index} className="space-y-2">
                <Label className="text-white">{kpi.name}</Label>
                <div className="flex items-center space-x-3">
                  <Input 
                    type="number"
                    defaultValue={kpi.current}
                    className="glass bg-white/5 border-white/10 w-32"
                  />
                  <span className="text-gray-400">/ {kpi.target} {kpi.unit}</span>
                </div>
              </div>
            ))}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsProgressDialogOpen(false)} className="glass border-white/10">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                setIsProgressDialogOpen(false);
                showToast({
                  title: 'Progress Updated',
                  description: 'KPIs have been updated successfully',
                  type: 'success'
                });
              }}
              className="btn-primary"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}