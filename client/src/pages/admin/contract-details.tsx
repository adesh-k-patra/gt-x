import { useState } from "react";
import { useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart
} from "recharts";
import { 
  ArrowLeft,
  FileText,
  Phone,
  Mail,
  Globe,
  MapPin,
  Calendar,
  DollarSign,
  Target,
  TrendingUp,
  Upload,
  Download,
  MessageSquare,
  Edit3,
  CheckCircle,
  Clock,
  AlertTriangle,
  Plus,
  Eye,
  Building,
  User,
  Handshake,
  Users,
  PenTool,
  Printer,
  ExternalLink,
  Link as LinkIcon,
  Edit,
  Send,
  TrendingDown,
  Activity,
  Shield,
  Award,
  Zap,
  RefreshCw,
  Share2,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Timer,
  Briefcase,
  Banknote,
  CreditCard,
  Receipt,
  Calculator,
  BarChart3,
  PieChart as PieChartIcon,
  History,
  Settings,
  FileSignature,
  UserCheck,
  GitBranch,
  Package
} from "lucide-react";
import { Link as RouterLink } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface ContractHistoryItem {
  id: number;
  type: 'created' | 'sent' | 'negotiation' | 'revision' | 'signed';
  action: string;
  actor: string;
  party: 'team' | 'player' | 'system';
  date: string;
  time: string;
  details?: string;
  changes?: Array<{
    field: string;
    oldValue: string;
    newValue: string;
  }>;
  attachments?: string[];
}

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 p-3 rounded-lg border border-gray-800 shadow-xl">
        <p className="text-white text-sm font-medium mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: ${entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ContractDetailsPage() {
  const [match, params] = useRoute("/admin/contract-details/:id");
  const [activeTab, setActiveTab] = useState("overview");
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [isDocumentDialogOpen, setIsDocumentDialogOpen] = useState(false);
  const [isAmendmentDialogOpen, setIsAmendmentDialogOpen] = useState(false);
  const [isGoalUploadOpen, setIsGoalUploadOpen] = useState(false);
  const [selectedDeliverable, setSelectedDeliverable] = useState<any>(null);
  const [isVerificationDialogOpen, setIsVerificationDialogOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const { toast } = useToast();
  
  // Enhanced contract data with more metrics
  const contract = {
    id: params?.id || "1",
    contractNumber: "CT-2024-001",
    title: "Premium Content Creation Partnership",
    type: "content_creation",
    counterparty: "Digital Media Inc",
    counterpartyType: "company",
    contactPerson: "Mark Rodriguez",
    email: "mark.rodriguez@digitalmedia.com",
    phone: "+1 (555) 987-6543",
    website: "https://digitalmedia.com",
    address: "456 Media Boulevard, Los Angeles, CA 90210",
    totalValue: 175000,
    monthlyPayment: 14583,
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    status: "active",
    priority: "high",
    progress: 68,
    signedDate: "2023-12-15",
    healthScore: 92,
    riskLevel: "low",
    nextMilestone: "Q4 Campaign Launch",
    daysUntilRenewal: 45,
    description: "Comprehensive content creation partnership including video production, social media management, and brand collaboration for Digital Media Inc's gaming division.",
    scope: [
      "Monthly video content creation (8 videos)",
      "Social media management and promotion",
      "Brand collaboration and endorsements",
      "Live streaming partnerships",
      "Event coverage and documentation"
    ],
    kpis: {
      revenueGenerated: 125000,
      deliverableCompletion: 89,
      paymentTimeliness: 100,
      satisfactionScore: 4.8,
      engagementRate: 15.4,
      contentViews: 2500000
    }
  };

  // KPI Cards Data with Sparklines
  const kpiCards = [
    {
      title: "Contract Value",
      value: `$${contract.totalValue.toLocaleString()}`,
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      sparkline: [120000, 130000, 135000, 142000, 150000, 158000, 165000, 175000],
      description: "Total contract value"
    },
    {
      title: "Health Score",
      value: `${contract.healthScore}%`,
      change: "+5.2%",
      trend: "up",
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      sparkline: [82, 84, 86, 88, 89, 90, 91, 92],
      description: "Overall contract health"
    },
    {
      title: "Completion Rate",
      value: `${contract.progress}%`,
      change: "+8.3%",
      trend: "up",
      icon: Target,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      sparkline: [45, 48, 52, 55, 58, 62, 65, 68],
      description: "Milestone completion"
    },
    {
      title: "Payment Status",
      value: "On Time",
      change: "100%",
      trend: "neutral",
      icon: CreditCard,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      sparkline: [100, 100, 100, 100, 100, 100, 100, 100],
      description: "Payment timeliness"
    }
  ];

  // Financial Performance Data
  const financialData = [
    { month: "Jan", revenue: 12500, expenses: 8000, profit: 4500 },
    { month: "Feb", revenue: 13800, expenses: 8500, profit: 5300 },
    { month: "Mar", revenue: 14200, expenses: 8200, profit: 6000 },
    { month: "Apr", revenue: 15500, expenses: 8800, profit: 6700 },
    { month: "May", revenue: 16200, expenses: 9000, profit: 7200 },
    { month: "Jun", revenue: 17800, expenses: 9500, profit: 8300 },
    { month: "Jul", revenue: 18500, expenses: 9800, profit: 8700 },
    { month: "Aug", revenue: 19200, expenses: 10000, profit: 9200 }
  ];

  // Deliverable Performance Data
  const deliverablePerformance = [
    { name: "Video Content", target: 8, actual: 9, efficiency: 112 },
    { name: "Social Posts", target: 20, actual: 22, efficiency: 110 },
    { name: "Live Streams", target: 16, actual: 18, efficiency: 112 },
    { name: "Event Coverage", target: 2, actual: 2, efficiency: 100 },
    { name: "Brand Collabs", target: 4, actual: 5, efficiency: 125 }
  ];

  // Risk Assessment Data
  const riskData = [
    { category: "Financial", score: 20, fullScore: 100 },
    { category: "Operational", score: 15, fullScore: 100 },
    { category: "Legal", score: 10, fullScore: 100 },
    { category: "Reputational", score: 5, fullScore: 100 },
    { category: "Strategic", score: 12, fullScore: 100 }
  ];

  // Engagement Metrics
  const engagementData = [
    { platform: "YouTube", followers: 250000, engagement: 15.2, fill: "#FF0000" },
    { platform: "Twitch", followers: 180000, engagement: 18.5, fill: "#9146FF" },
    { platform: "Twitter", followers: 150000, engagement: 12.8, fill: "#1DA1F2" },
    { platform: "Instagram", followers: 120000, engagement: 16.4, fill: "#E4405F" },
    { platform: "TikTok", followers: 200000, engagement: 22.3, fill: "#000000" }
  ];

  // Timeline data
  const timelineData = [
    { date: "2023-12-01", event: "Contract Initiated", type: "milestone", status: "completed" },
    { date: "2023-12-15", event: "Contract Signed", type: "milestone", status: "completed" },
    { date: "2024-01-01", event: "Contract Start", type: "milestone", status: "completed" },
    { date: "2024-03-31", event: "Q1 Review", type: "review", status: "completed" },
    { date: "2024-06-30", event: "Mid-Year Evaluation", type: "review", status: "completed" },
    { date: "2024-09-30", event: "Q3 Campaign Launch", type: "milestone", status: "in_progress" },
    { date: "2024-12-31", event: "Contract End", type: "milestone", status: "pending" }
  ];

  const documents = [
    {
      id: 1,
      name: "Master Service Agreement",
      type: "contract",
      uploadDate: "2023-12-15",
      size: "3.2 MB",
      signed: true,
      signedBy: ["Digital Media Inc", "GT Team"],
      url: "#"
    },
    {
      id: 2,
      name: "Amendment #1 - Payment Terms",
      type: "amendment",
      uploadDate: "2024-03-15",
      size: "1.1 MB",
      signed: true,
      signedBy: ["Mark Rodriguez", "Admin User"],
      url: "#"
    },
    {
      id: 3,
      name: "Performance Report Q2",
      type: "report",
      uploadDate: "2024-07-01",
      size: "2.5 MB",
      signed: false,
      url: "#"
    }
  ];

  // Contract History
  const contractHistory: ContractHistoryItem[] = [
    {
      id: 1,
      type: "created",
      action: "Contract Created",
      actor: "System",
      party: "system",
      date: "2023-12-01",
      time: "10:00 AM",
      details: "Initial contract draft created"
    },
    {
      id: 2,
      type: "sent",
      action: "Contract Sent for Review",
      actor: "Admin User",
      party: "team",
      date: "2023-12-05",
      time: "2:30 PM",
      details: "Sent to Digital Media Inc for review"
    },
    {
      id: 3,
      type: "negotiation",
      action: "Counter Offer Received",
      actor: "Mark Rodriguez",
      party: "player",
      date: "2023-12-08",
      time: "11:15 AM",
      changes: [
        { field: "Monthly Payment", oldValue: "$12,000", newValue: "$14,583" },
        { field: "Content Quantity", oldValue: "6 videos", newValue: "8 videos" }
      ]
    },
    {
      id: 4,
      type: "revision",
      action: "Terms Updated",
      actor: "Admin User",
      party: "team",
      date: "2023-12-10",
      time: "3:45 PM",
      details: "Accepted counter offer with minor adjustments"
    },
    {
      id: 5,
      type: "signed",
      action: "Contract Signed",
      actor: "Both Parties",
      party: "team",
      date: "2023-12-15",
      time: "4:00 PM",
      details: "Contract fully executed and effective"
    }
  ];

  const milestones = [
    { id: 1, title: "Contract Execution", date: "2024-01-01", status: "completed", progress: 100, value: 0 },
    { id: 2, title: "Q1 Content Delivery", date: "2024-03-31", status: "completed", progress: 100, value: 43750 },
    { id: 3, title: "Mid-Year Performance Review", date: "2024-06-30", status: "completed", progress: 100, value: 87500 },
    { id: 4, title: "Q3 Campaign Launch", date: "2024-09-30", status: "in_progress", progress: 75, value: 131250 },
    { id: 5, title: "Year-End Evaluation", date: "2024-12-31", status: "pending", progress: 0, value: 175000 }
  ];

  return (
    <AdminLayout>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 border-b border-gray-800">
        <div className="absolute inset-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative p-8">
          {/* Back Button */}
          <RouterLink href="/admin/contracts" className="mb-6 inline-block">
            <Button 
              variant="ghost" 
              size="sm"
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Contracts
            </Button>
          </RouterLink>

          {/* Contract Header */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-3xl font-bold text-white">{contract.title}</h1>
                <Badge className={`
                  ${contract.priority === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' : ''}
                  ${contract.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : ''}
                  ${contract.priority === 'low' ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}
                `}>
                  {contract.priority.toUpperCase()} PRIORITY
                </Badge>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  {contract.status.toUpperCase()}
                </Badge>
              </div>
              
              <div className="flex items-center gap-6 text-white/60">
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  {contract.contractNumber}
                </span>
                <span className="flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  {contract.counterparty}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button size="sm" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                <Edit className="w-4 h-4 mr-2" />
                Edit Contract
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {kpiCards.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={index}
                  className={`
                    relative p-6 rounded-lg border backdrop-blur-md
                    ${kpi.bgColor} ${kpi.borderColor}
                    hover:shadow-lg hover:shadow-${kpi.color}/20
                    transition-all duration-300 hover:-translate-y-1
                    overflow-hidden group
                  `}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                        <Icon className={`w-6 h-6 ${kpi.color}`} />
                      </div>
                      <div className="flex items-center gap-1">
                        {kpi.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
                        {kpi.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
                        <span className={`text-sm font-medium ${
                          kpi.trend === 'up' ? 'text-green-400' : 
                          kpi.trend === 'down' ? 'text-red-400' : 
                          'text-white/60'
                        }`}>
                          {kpi.change}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mb-2">
                      <p className="text-white/60 text-sm mb-1">{kpi.title}</p>
                      <p className="text-2xl font-bold text-white">{kpi.value}</p>
                      <p className="text-white/40 text-xs mt-1">{kpi.description}</p>
                    </div>

                    {/* Mini Sparkline */}
                    <div className="h-8 mt-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={kpi.sparkline.map((value, i) => ({ value, index: i }))}>
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke={kpi.color.replace('text-', '#')}
                            strokeWidth={2}
                            dot={false}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-800/50 border border-gray-700 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gray-700">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="financials" className="data-[state=active]:bg-gray-700">
              <DollarSign className="w-4 h-4 mr-2" />
              Financials
            </TabsTrigger>
            <TabsTrigger value="performance" className="data-[state=active]:bg-gray-700">
              <Target className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:bg-gray-700">
              <FileText className="w-4 h-4 mr-2" />
              Documents
            </TabsTrigger>
            <TabsTrigger value="timeline" className="data-[state=active]:bg-gray-700">
              <Clock className="w-4 h-4 mr-2" />
              Timeline
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-gray-700">
              <History className="w-4 h-4 mr-2" />
              History
            </TabsTrigger>
            <TabsTrigger value="communications" className="data-[state=active]:bg-gray-700">
              <MessageSquare className="w-4 h-4 mr-2" />
              Communications
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Contract Details Card */}
              <Card className="lg:col-span-2 bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-purple-400" />
                    Contract Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-white/60 text-sm mb-2">Description</h4>
                    <p className="text-white text-sm leading-relaxed">{contract.description}</p>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-3">Scope of Work</h4>
                    <div className="space-y-2">
                      {contract.scope.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-white text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800">
                    <div>
                      <p className="text-white/60 text-sm">Contract Duration</p>
                      <p className="text-white font-medium">12 months</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Days Until Renewal</p>
                      <p className="text-white font-medium">{contract.daysUntilRenewal} days</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Next Milestone</p>
                      <p className="text-white font-medium">{contract.nextMilestone}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Risk Level</p>
                      <Badge className={`
                        ${contract.riskLevel === 'low' ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}
                        ${contract.riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' : ''}
                        ${contract.riskLevel === 'high' ? 'bg-red-500/20 text-red-400 border-red-500/30' : ''}
                      `}>
                        {contract.riskLevel.toUpperCase()}
                      </Badge>
                    </div>
                    {contract.type === 'sponsorship' && (
                      <>
                        <div>
                          <p className="text-white/60 text-sm">Sponsorship Level</p>
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                            {(contract as any).sponsorshipLevel ? (contract as any).sponsorshipLevel.toUpperCase() : 'CUSTOM'}
                          </Badge>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-400" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{contract.contactPerson}</p>
                      <p className="text-white/60 text-sm">{contract.counterparty}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a href={`mailto:${contract.email}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">{contract.email}</span>
                    </a>
                    <a href={`tel:${contract.phone}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">{contract.phone}</span>
                    </a>
                    <a href={contract.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/60 hover:text-white transition-colors">
                      <Globe className="w-4 h-4" />
                      <span className="text-sm">{contract.website}</span>
                    </a>
                    <div className="flex items-start gap-3 text-white/60">
                      <MapPin className="w-4 h-4 mt-0.5" />
                      <span className="text-sm">{contract.address}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sponsorship-Specific Details */}
            {contract.type === 'sponsorship' && (
              <div className="space-y-6">
                {/* Sponsorship Goals & KPIs */}
                <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Target className="w-5 h-5 text-green-400" />
                      Sponsorship Goals & KPIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-white/60 text-sm mb-2">Primary Goals</p>
                        <p className="text-white">Increase brand awareness and engagement in gaming community through strategic partnership</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                          <p className="text-white/60 text-sm">Audience Reach Target</p>
                          <p className="text-white text-lg font-medium">1M impressions/month</p>
                        </div>
                        <div className="p-4 bg-gray-800/50 rounded-lg">
                          <p className="text-white/60 text-sm">Engagement Target</p>
                          <p className="text-white text-lg font-medium">15% engagement rate</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Deliverables & Requirements */}
                <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-400" />
                      Deliverables & Requirements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-white/60 text-sm mb-3">Active Deliverables</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {['Jersey Logo Placement', 'Website Banner', 'Social Media Promotion', 'Video Content Integration', 
                            'Event Booth Space', 'Live Stream Integration'].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-400" />
                              <span className="text-white text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-800">
                        <div>
                          <p className="text-white/60 text-sm">Event Appearances</p>
                          <p className="text-white">12 per year</p>
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">Social Media Posts</p>
                          <p className="text-white">4 per month</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Bonuses */}
                <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-yellow-400" />
                      Performance Bonuses & Incentives
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-4 bg-gray-800/50 rounded-lg flex justify-between items-center">
                        <div>
                          <p className="text-white font-medium">View Milestone Bonus</p>
                          <p className="text-white/60 text-sm">Per 1M views achieved</p>
                        </div>
                        <span className="text-green-400 font-semibold">$5,000</span>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg flex justify-between items-center">
                        <div>
                          <p className="text-white font-medium">Tournament Win Bonus</p>
                          <p className="text-white/60 text-sm">Per major tournament victory</p>
                        </div>
                        <span className="text-green-400 font-semibold">$10,000</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Brand Guidelines & Communication */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        Brand Guidelines
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-white/60 text-sm">Brand Usage</p>
                        <p className="text-white text-sm">Follow Red Bull brand colors and logo placement rules</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Restrictions</p>
                        <p className="text-white text-sm">No competitor sponsorships allowed</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Approval Process</p>
                        <p className="text-white text-sm">48-hour approval for all content</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-green-400" />
                        Communication Plan
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-white/60 text-sm">Reporting Frequency</p>
                        <p className="text-white text-sm">Monthly performance reports</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Meeting Schedule</p>
                        <p className="text-white text-sm">Monthly review calls</p>
                      </div>
                      <div>
                        <p className="text-white/60 text-sm">Channels</p>
                        <p className="text-white text-sm">Email, Slack</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Risk Assessment */}
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-yellow-400" />
                  Risk Assessment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={riskData}>
                        <PolarGrid stroke="#374151" />
                        <PolarAngleAxis dataKey="category" stroke="#9CA3AF" />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#374151" />
                        <Radar name="Risk Score" dataKey="score" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    {riskData.map((risk, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-white text-sm">{risk.category}</span>
                          <span className="text-white/60 text-sm">{risk.score}%</span>
                        </div>
                        <Progress value={risk.score} className="h-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Milestones Progress */}
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Milestones Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {milestones.map((milestone) => (
                    <div key={milestone.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            milestone.status === 'completed' ? 'bg-green-500/20' :
                            milestone.status === 'in_progress' ? 'bg-blue-500/20' :
                            'bg-gray-700'
                          }`}>
                            {milestone.status === 'completed' ? (
                              <CheckCircle className="w-5 h-5 text-green-400" />
                            ) : milestone.status === 'in_progress' ? (
                              <Clock className="w-5 h-5 text-blue-400" />
                            ) : (
                              <Timer className="w-5 h-5 text-white/40" />
                            )}
                          </div>
                          <div>
                            <p className="text-white font-medium">{milestone.title}</p>
                            <p className="text-white/60 text-sm">{new Date(milestone.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">${milestone.value.toLocaleString()}</p>
                          <p className="text-white/60 text-sm">{milestone.progress}% complete</p>
                        </div>
                      </div>
                      <Progress value={milestone.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Financials Tab */}
          <TabsContent value="financials" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Financial Overview */}
              <Card className="lg:col-span-2 bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-400" />
                    Financial Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={financialData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="month" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                        <Bar dataKey="revenue" fill="#10B981" />
                        <Bar dataKey="expenses" fill="#EF4444" />
                        <Line type="monotone" dataKey="profit" stroke="#8B5CF6" strokeWidth={3} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Summary */}
              <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-yellow-400" />
                    Financial Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Total Revenue</span>
                      <span className="text-white font-medium">${contract.kpis.revenueGenerated.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Monthly Average</span>
                      <span className="text-white font-medium">${(contract.kpis.revenueGenerated / 8).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Remaining Value</span>
                      <span className="text-white font-medium">${(contract.totalValue - contract.kpis.revenueGenerated).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Payment Status</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">ON TIME</Badge>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <p className="text-white/60 text-sm mb-2">Revenue Progress</p>
                    <Progress value={(contract.kpis.revenueGenerated / contract.totalValue) * 100} className="h-3" />
                    <p className="text-white/40 text-xs mt-2">
                      {((contract.kpis.revenueGenerated / contract.totalValue) * 100).toFixed(1)}% of total contract value
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Schedule */}
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-blue-400" />
                  Payment Schedule
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-800">
                        <th className="text-left py-3 px-4 text-white/60 text-sm">Payment Date</th>
                        <th className="text-left py-3 px-4 text-white/60 text-sm">Amount</th>
                        <th className="text-left py-3 px-4 text-white/60 text-sm">Status</th>
                        <th className="text-left py-3 px-4 text-white/60 text-sm">Invoice</th>
                        <th className="text-left py-3 px-4 text-white/60 text-sm">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...Array(8)].map((_, index) => {
                        const date = new Date(2024, index, 1);
                        const isPaid = index < 8;
                        return (
                          <tr key={index} className="border-b border-gray-800">
                            <td className="py-3 px-4 text-white">{date.toLocaleDateString()}</td>
                            <td className="py-3 px-4 text-white">${contract.monthlyPayment.toLocaleString()}</td>
                            <td className="py-3 px-4">
                              <Badge className={isPaid ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                                {isPaid ? 'PAID' : 'SCHEDULED'}
                              </Badge>
                            </td>
                            <td className="py-3 px-4">
                              {isPaid && (
                                <Button size="sm" variant="ghost" className="text-blue-400 hover:text-blue-300">
                                  <Download className="w-4 h-4 mr-1" />
                                  INV-{date.getFullYear()}-{String(index + 1).padStart(3, '0')}
                                </Button>
                              )}
                            </td>
                            <td className="py-3 px-4 text-white/60 text-sm">
                              {isPaid ? 'Payment received on time' : '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Deliverable Performance */}
              <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-400" />
                    Deliverable Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={deliverablePerformance} layout="horizontal">
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="target" fill="#6B7280" />
                        <Bar dataKey="actual" fill="#8B5CF6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Engagement Metrics */}
              <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    Engagement Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={engagementData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, engagement }) => `${name}: ${engagement}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="engagement"
                        >
                          {engagementData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Content Performance Metrics */}
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Eye className="w-5 h-5 text-green-400" />
                  Content Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-gray-800/50 rounded-lg">
                    <Eye className="w-8 h-8 text-green-400 mx-auto mb-3" />
                    <p className="text-3xl font-bold text-white mb-1">{(contract.kpis.contentViews / 1000000).toFixed(1)}M</p>
                    <p className="text-white/60 text-sm">Total Views</p>
                    <p className="text-green-400 text-xs mt-2">+25.3% from last month</p>
                  </div>
                  <div className="text-center p-6 bg-gray-800/50 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                    <p className="text-3xl font-bold text-white mb-1">{contract.kpis.engagementRate}%</p>
                    <p className="text-white/60 text-sm">Engagement Rate</p>
                    <p className="text-blue-400 text-xs mt-2">+3.2% from last month</p>
                  </div>
                  <div className="text-center p-6 bg-gray-800/50 rounded-lg">
                    <Award className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                    <p className="text-3xl font-bold text-white mb-1">{contract.kpis.satisfactionScore}</p>
                    <p className="text-white/60 text-sm">Satisfaction Score</p>
                    <p className="text-purple-400 text-xs mt-2">Excellent rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-400" />
                  Contract Documents
                </CardTitle>
                <Button
                  size="sm"
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={() => setIsDocumentDialogOpen(true)}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Document
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          doc.type === 'contract' ? 'bg-purple-500/20' :
                          doc.type === 'amendment' ? 'bg-blue-500/20' :
                          'bg-green-500/20'
                        }`}>
                          <FileText className={`w-6 h-6 ${
                            doc.type === 'contract' ? 'text-purple-400' :
                            doc.type === 'amendment' ? 'text-blue-400' :
                            'text-green-400'
                          }`} />
                        </div>
                        <div>
                          <p className="text-white font-medium">{doc.name}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-white/60 text-sm">{doc.size}</span>
                            <span className="text-white/60 text-sm">•</span>
                            <span className="text-white/60 text-sm">Uploaded {doc.uploadDate}</span>
                            {doc.signed && (
                              <>
                                <span className="text-white/60 text-sm">•</span>
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                                  <FileSignature className="w-3 h-3 mr-1" />
                                  SIGNED
                                </Badge>
                              </>
                            )}
                          </div>
                          {doc.signedBy && (
                            <div className="flex items-center gap-2 mt-2">
                              <UserCheck className="w-4 h-4 text-white/40" />
                              <span className="text-white/40 text-xs">
                                Signed by: {doc.signedBy.join(', ')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="text-white/60 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-white/60 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="space-y-6">
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-400" />
                  Contract Timeline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {timelineData.map((event, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          event.status === 'completed' ? 'bg-green-500/20 border-2 border-green-500' :
                          event.status === 'in_progress' ? 'bg-blue-500/20 border-2 border-blue-500' :
                          'bg-gray-700 border-2 border-gray-600'
                        }`}>
                          {event.status === 'completed' ? (
                            <CheckCircle className="w-6 h-6 text-green-400" />
                          ) : event.status === 'in_progress' ? (
                            <Clock className="w-6 h-6 text-blue-400" />
                          ) : (
                            <Timer className="w-6 h-6 text-white/40" />
                          )}
                        </div>
                        {index < timelineData.length - 1 && (
                          <div className={`w-0.5 h-20 ${
                            event.status === 'completed' ? 'bg-green-500' : 'bg-gray-700'
                          }`} />
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-white font-medium">{event.event}</h4>
                          <span className="text-white/60 text-sm">{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <Badge className={`
                          ${event.type === 'milestone' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : ''}
                          ${event.type === 'review' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' : ''}
                        `}>
                          {event.type.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-purple-400" />
                  Contract History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contractHistory.map((item) => (
                    <div key={item.id} className="relative">
                      <div className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            item.type === 'created' ? 'bg-gray-700' :
                            item.type === 'sent' ? 'bg-blue-500/20' :
                            item.type === 'negotiation' ? 'bg-yellow-500/20' :
                            item.type === 'revision' ? 'bg-purple-500/20' :
                            'bg-green-500/20'
                          }`}>
                            {item.type === 'created' && <Plus className="w-5 h-5 text-white" />}
                            {item.type === 'sent' && <Send className="w-5 h-5 text-blue-400" />}
                            {item.type === 'negotiation' && <GitBranch className="w-5 h-5 text-yellow-400" />}
                            {item.type === 'revision' && <Edit3 className="w-5 h-5 text-purple-400" />}
                            {item.type === 'signed' && <PenTool className="w-5 h-5 text-green-400" />}
                          </div>
                          {item.id < contractHistory.length && (
                            <div className="w-0.5 h-full bg-gray-700 mt-2" />
                          )}
                        </div>
                        
                        <div className="flex-1 pb-6">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <h4 className="text-white font-medium">{item.action}</h4>
                              <Badge className={`text-xs ${
                                item.party === 'team' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                                item.party === 'player' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' :
                                'bg-gray-700 text-white/60 border-gray-600'
                              }`}>
                                {item.party.toUpperCase()}
                              </Badge>
                            </div>
                            <span className="text-white/60 text-sm">{item.date} at {item.time}</span>
                          </div>
                          
                          <p className="text-white/60 text-sm mb-2">By {item.actor}</p>
                          
                          {item.details && (
                            <p className="text-white/80 text-sm mb-3">{item.details}</p>
                          )}
                          
                          {item.changes && (
                            <div className="bg-gray-800/50 rounded-lg p-4 space-y-2">
                              {item.changes.map((change, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <span className="text-white/60 text-sm">{change.field}:</span>
                                  <span className="text-red-400 text-sm line-through">{change.oldValue}</span>
                                  <ArrowRight className="w-4 h-4 text-white/40" />
                                  <span className="text-green-400 text-sm">{change.newValue}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Communications Tab */}
          <TabsContent value="communications" className="space-y-6">
            {/* Negotiation History for Sponsorship Contracts */}
            {contract.type === 'sponsorship' && (
              <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <FileText className="w-5 h-5 text-purple-400" />
                    Sponsorship Negotiation History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Initial Contract Sent */}
                    <div className="p-4 bg-gray-800/50 rounded-lg border-l-4 border-blue-500">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <Send className="w-5 h-5 text-blue-400" />
                          <div>
                            <span className="text-white font-medium">Contract Sent to Red Bull Gaming</span>
                            <p className="text-white/60 text-xs">From: contracts@gtpay.com</p>
                          </div>
                        </div>
                        <span className="text-white/60 text-sm">Dec 1, 2023 - 10:00 AM</span>
                      </div>
                      <p className="text-white/80 text-sm mb-2">Initial sponsorship proposal sent with Title sponsorship level.</p>
                      <div className="bg-gray-900/50 p-3 rounded space-y-1 text-sm">
                        <p className="text-white/60">• Contract Value: $250,000/year</p>
                        <p className="text-white/60">• Sponsorship Level: Title</p>
                        <p className="text-white/60">• Event Appearances: 12/year</p>
                        <p className="text-white/60">• Social Posts: 4/month</p>
                      </div>
                    </div>

                    {/* Response from Sponsor */}
                    <div className="p-4 bg-gray-800/50 rounded-lg border-l-4 border-yellow-500">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <MessageSquare className="w-5 h-5 text-yellow-400" />
                          <div>
                            <span className="text-white font-medium">Counter Proposal from Red Bull</span>
                            <p className="text-white/60 text-xs">From: partnerships@redbull.com</p>
                          </div>
                        </div>
                        <span className="text-white/60 text-sm">Dec 3, 2023 - 2:30 PM</span>
                      </div>
                      <p className="text-white/80 text-sm mb-2">Red Bull requests modifications to deliverables and bonus structure.</p>
                      <div className="bg-gray-900/50 p-3 rounded space-y-1 text-sm">
                        <p className="text-white/60">• Requested: Additional 2 event appearances (14 total)</p>
                        <p className="text-white/60">• Requested: Exclusive streaming platform rights</p>
                        <p className="text-white/60">• Offered: +$50,000 for exclusivity clause</p>
                        <p className="text-white/60">• New Total: $300,000/year</p>
                      </div>
                    </div>

                    {/* Internal Discussion */}
                    <div className="p-4 bg-gray-800/50 rounded-lg border-l-4 border-gray-500">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-gray-400" />
                          <div>
                            <span className="text-white font-medium">Internal Team Review</span>
                            <p className="text-white/60 text-xs">Team Meeting</p>
                          </div>
                        </div>
                        <span className="text-white/60 text-sm">Dec 4, 2023 - 11:00 AM</span>
                      </div>
                      <p className="text-white/80 text-sm">Legal and management team reviewed counter proposal. Approved with minor adjustments.</p>
                    </div>

                    {/* Revised Offer */}
                    <div className="p-4 bg-gray-800/50 rounded-lg border-l-4 border-green-500">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <Edit3 className="w-5 h-5 text-green-400" />
                          <div>
                            <span className="text-white font-medium">Revised Contract Sent</span>
                            <p className="text-white/60 text-xs">From: contracts@gtpay.com</p>
                          </div>
                        </div>
                        <span className="text-white/60 text-sm">Dec 5, 2023 - 3:45 PM</span>
                      </div>
                      <p className="text-white/80 text-sm mb-2">Accepted most terms with platform exclusivity limited to gaming content only.</p>
                      <div className="bg-gray-900/50 p-3 rounded space-y-1 text-sm">
                        <p className="text-white/60">• Final Value: $285,000/year</p>
                        <p className="text-white/60">• Event Appearances: 14/year</p>
                        <p className="text-white/60">• Exclusivity: Gaming content only</p>
                        <p className="text-white/60">• Added: Quarterly performance bonuses</p>
                      </div>
                    </div>

                    {/* Final Agreement */}
                    <div className="p-4 bg-gray-800/50 rounded-lg border-l-4 border-purple-500">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-400" />
                          <div>
                            <span className="text-white font-medium">Agreement Reached</span>
                            <p className="text-white/60 text-xs">Both parties agreed to terms</p>
                          </div>
                        </div>
                        <span className="text-white/60 text-sm">Dec 7, 2023 - 4:00 PM</span>
                      </div>
                      <p className="text-white/80 text-sm">Red Bull accepted revised terms. Contract ready for signature.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* General Communication Log */}
            <Card className="bg-gray-900/50 backdrop-blur-md border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                  General Communication Log
                </CardTitle>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => setIsNoteDialogOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Note
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-blue-400" />
                        <span className="text-white font-medium">Email: Q3 Performance Review</span>
                      </div>
                      <span className="text-white/60 text-sm">2 days ago</span>
                    </div>
                    <p className="text-white/80 text-sm">Sent quarterly performance review to client. Positive feedback received on content quality and engagement metrics.</p>
                  </div>
                  
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-green-400" />
                        <span className="text-white font-medium">Call: Campaign Strategy Discussion</span>
                      </div>
                      <span className="text-white/60 text-sm">5 days ago</span>
                    </div>
                    <p className="text-white/80 text-sm">30-minute call to discuss upcoming Q4 campaign strategy. Agreed on holiday content calendar and promotional schedule.</p>
                  </div>
                  
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="w-5 h-5 text-purple-400" />
                        <span className="text-white font-medium">Meeting: Monthly Sync</span>
                      </div>
                      <span className="text-white/60 text-sm">1 week ago</span>
                    </div>
                    <p className="text-white/80 text-sm">Monthly sync meeting completed. Reviewed deliverables, discussed performance metrics, and aligned on next month's priorities.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Note Dialog */}
      <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Add Communication Note</DialogTitle>
            <DialogDescription className="text-white/60">
              Log a communication entry for this contract
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="note-type" className="text-white">Type</Label>
              <Select>
                <SelectTrigger id="note-type" className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="call">Phone Call</SelectItem>
                  <SelectItem value="meeting">Meeting</SelectItem>
                  <SelectItem value="note">General Note</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="note-subject" className="text-white">Subject</Label>
              <Input
                id="note-subject"
                placeholder="Enter subject"
                className="bg-gray-800 border-gray-700 text-white placeholder-white/40"
              />
            </div>
            <div>
              <Label htmlFor="note-content" className="text-white">Note</Label>
              <Textarea
                id="note-content"
                placeholder="Enter your note here..."
                className="bg-gray-800 border-gray-700 text-white placeholder-white/40"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsNoteDialogOpen(false)}
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  toast({
                    title: "Note added",
                    description: "Communication note has been added successfully",
                  });
                  setIsNoteDialogOpen(false);
                }}
              >
                Add Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upload Document Dialog */}
      <Dialog open={isDocumentDialogOpen} onOpenChange={setIsDocumentDialogOpen}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Upload Document</DialogTitle>
            <DialogDescription className="text-white/60">
              Upload a new document for this contract
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="doc-type" className="text-white">Document Type</Label>
              <Select>
                <SelectTrigger id="doc-type" className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="amendment">Amendment</SelectItem>
                  <SelectItem value="report">Report</SelectItem>
                  <SelectItem value="invoice">Invoice</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="doc-file" className="text-white">File</Label>
              <Input
                id="doc-file"
                type="file"
                className="bg-gray-800 border-gray-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-purple-600 file:text-white hover:file:bg-purple-700"
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsDocumentDialogOpen(false)}
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
              >
                Cancel
              </Button>
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white"
                onClick={() => {
                  toast({
                    title: "Document uploaded",
                    description: "Document has been uploaded successfully",
                  });
                  setIsDocumentDialogOpen(false);
                }}
              >
                Upload
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}