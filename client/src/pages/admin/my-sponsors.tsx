import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToastNotification, toastPresets } from "@/hooks/use-toast-notification";
import { 
  Plus, 
  Award, 
  DollarSign, 
  TrendingUp,
  Calendar,
  Search,
  Filter,
  MoreHorizontal,
  Building,
  Users,
  Target,
  FileText,
  Upload,
  Eye,
  Edit3,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Handshake,
  MessageSquare,
  Download,
  Link,
  Mail,
  Phone,
  Globe,
  MapPin,
  Zap,
  Shield,
  Star,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Activity,
  Briefcase,
  UserCheck,
  CircleDollarSign,
  Sparkles,
  Trophy,
  Flame,
  Crown,
  Timer,
  CalendarCheck,
  CalendarX,
  TrendingDown,
  Info,
  CheckCircle2,
  Percent,
  ListFilter,
  LayoutGrid,
  List,
  Send
} from "lucide-react";
import { Link as RouterLink } from "wouter";
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart as RechartsPieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar } from "recharts";

interface Sponsor {
  id: number;
  sponsorName: string;
  logo?: string;
  industry: string;
  website: string;
  brandContact: string;
  brandEmail: string;
  brandPhone: string;
  contractId: string;
  totalAmount: number;
  monthlyPayment: number;
  currency: string;
  startDate: string;
  endDate: string;
  status: "active" | "negotiation" | "pending" | "ended" | "paused";
  tier: "title" | "diamond" | "gold" | "silver" | "bronze" | "custom";
  category: string;
  priority: "high" | "medium" | "low";
  progressPercentage: number;
  performanceScore: number;
  description: string;
  goals: string[];
  deliverables: string[];
  kpis: {
    name: string;
    target: number;
    current: number;
    unit: string;
  }[];
  paymentTerms: string;
  documentsCount: number;
  notesCount: number;
  lastUpdate: string;
  nextMilestone: string;
  nextPaymentDate: string;
  totalPaid: number;
  totalPending: number;
  roi: number;
  engagementRate: number;
  satisfactionScore: number;
}

export default function MySponsorPageRedesigned() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedTimeRange, setSelectedTimeRange] = useState("month");
  const [sponsorshipTab, setSponsorshipTab] = useState("active");
  const [requestedSubTab, setRequestedSubTab] = useState("sent");
  const { showToast } = useToastNotification();

  // Revenue data for chart
  const revenueData = [
    { month: 'Jan', revenue: 45000, sponsors: 8 },
    { month: 'Feb', revenue: 52000, sponsors: 9 },
    { month: 'Mar', revenue: 58000, sponsors: 10 },
    { month: 'Apr', revenue: 63000, sponsors: 11 },
    { month: 'May', revenue: 71000, sponsors: 12 },
    { month: 'Jun', revenue: 78500, sponsors: 12 }
  ];

  // Sponsor distribution data
  const sponsorDistribution = [
    { name: 'Hardware', value: 35, color: '#8B5CF6' },
    { name: 'Software', value: 25, color: '#3B82F6' },
    { name: 'Beverage', value: 20, color: '#F97316' },
    { name: 'Platform', value: 15, color: '#06B6D4' },
    { name: 'Other', value: 5, color: '#6B7280' }
  ];

  // Performance metrics
  const performanceMetrics = [
    { metric: 'Deliverables', score: 95 },
    { metric: 'Engagement', score: 88 },
    { metric: 'ROI', score: 92 },
    { metric: 'Communication', score: 97 },
    { metric: 'Brand Alignment', score: 85 },
    { metric: 'Audience Reach', score: 90 }
  ];

  const stats = [
    {
      title: "Total Revenue",
      value: "$345,000",
      change: "+22.5%",
      icon: CircleDollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      trend: "up",
      subtitle: "This year"
    },
    {
      title: "Active Sponsors",
      value: "16",
      change: "+4 this quarter",
      icon: Handshake,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10",
      trend: "up",
      subtitle: "Premium & standard"
    },
    {
      title: "Avg Deal Value", 
      value: "$21,562",
      change: "+15%",
      icon: TrendingUp,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      trend: "up",
      subtitle: "Per sponsor"
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "+6%",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      trend: "up",
      subtitle: "Deal completion"
    }
  ];

  const sponsors: Sponsor[] = [
    {
      id: 1,
      sponsorName: "GameTech Industries",
      industry: "Gaming Hardware",
      website: "www.gametech.com",
      brandContact: "Sarah Johnson",
      brandEmail: "sarah@gametech.com",
      brandPhone: "+1 (555) 123-4567",
      contractId: "GTI-2024-001",
      totalAmount: 125000,
      monthlyPayment: 10416,
      currency: "USD",
      startDate: "2024-01-15",
      endDate: "2024-12-15",
      status: "active",
      tier: "diamond",
      category: "Hardware",
      priority: "high",
      progressPercentage: 78,
      performanceScore: 92,
      description: "Premium gaming hardware sponsorship including exclusive peripherals and streaming equipment",
      goals: [
        "Monthly streaming minimum 100 hours",
        "Tournament participation (minimum 3 events)",
        "Social media promotion (weekly posts)",
        "Product review videos (monthly)"
      ],
      deliverables: [
        "Twitch overlay integration",
        "YouTube content creation",
        "Event appearances",
        "Social media campaigns"
      ],
      kpis: [
        { name: "Stream Hours", target: 100, current: 92, unit: "hrs/month" },
        { name: "Social Reach", target: 500000, current: 478000, unit: "impressions" },
        { name: "Engagement Rate", target: 5, current: 4.8, unit: "%" },
        { name: "Content Pieces", target: 8, current: 7, unit: "videos" }
      ],
      paymentTerms: "Monthly payment on 1st of each month",
      documentsCount: 12,
      notesCount: 24,
      lastUpdate: "2 hours ago",
      nextMilestone: "Q3 Review Meeting",
      nextPaymentDate: "2024-07-01",
      totalPaid: 62500,
      totalPending: 62500,
      roi: 285,
      engagementRate: 4.8,
      satisfactionScore: 94
    },
    {
      id: 2,
      sponsorName: "Energy Boost Pro",
      industry: "Sports Nutrition",
      website: "www.energyboostpro.com",
      brandContact: "Mike Chen", 
      brandEmail: "mike@energyboost.com",
      brandPhone: "+1 (555) 234-5678",
      contractId: "EBP-2024-002",
      totalAmount: 85000,
      monthlyPayment: 14166,
      currency: "USD",
      startDate: "2024-03-01",
      endDate: "2024-08-31",
      status: "active",
      tier: "gold",
      category: "Beverage",
      priority: "high",
      progressPercentage: 92,
      performanceScore: 88,
      description: "Premium energy drink partnership for gaming events and daily streaming",
      goals: [
        "Product placement in streams",
        "Event booth appearances",
        "Social media mentions",
        "Exclusive drink reviews"
      ],
      deliverables: [
        "Stream integration",
        "Event participation",
        "Content creation",
        "Influencer collaboration"
      ],
      kpis: [
        { name: "Product Visibility", target: 100, current: 95, unit: "%" },
        { name: "Event Presence", target: 6, current: 5, unit: "events" },
        { name: "Social Mentions", target: 50, current: 48, unit: "posts" },
        { name: "Sales Impact", target: 15, current: 18, unit: "% increase" }
      ],
      paymentTerms: "Bi-monthly payments",
      documentsCount: 8,
      notesCount: 16,
      lastUpdate: "1 day ago",
      nextMilestone: "Summer Event Activation",
      nextPaymentDate: "2024-07-15",
      totalPaid: 56666,
      totalPending: 28334,
      roi: 320,
      engagementRate: 5.2,
      satisfactionScore: 91
    },
    {
      id: 3,
      sponsorName: "StreamPro Platform",
      industry: "Streaming Technology",
      website: "www.streampro.io",
      brandContact: "Alex Rivera",
      brandEmail: "alex@streampro.io", 
      brandPhone: "+1 (555) 345-6789",
      contractId: "SPP-2024-003",
      totalAmount: 60000,
      monthlyPayment: 5000,
      currency: "USD",
      startDate: "2024-04-01",
      endDate: "2025-03-31",
      status: "negotiation",
      tier: "silver",
      category: "Software",
      priority: "medium",
      progressPercentage: 0,
      performanceScore: 0,
      description: "Streaming software and platform partnership with exclusive features",
      goals: [
        "Platform exclusive streaming",
        "Feature testimonials",
        "Beta testing participation",
        "Community engagement"
      ],
      deliverables: [
        "Exclusive content",
        "Feature promotion",
        "User feedback",
        "Community building"
      ],
      kpis: [
        { name: "Platform Usage", target: 80, current: 0, unit: "hrs/month" },
        { name: "Feature Adoption", target: 100, current: 0, unit: "%" },
        { name: "Community Growth", target: 1000, current: 0, unit: "members" },
        { name: "Feedback Quality", target: 90, current: 0, unit: "score" }
      ],
      paymentTerms: "Quarterly payments",
      documentsCount: 4,
      notesCount: 18,
      lastUpdate: "3 hours ago",
      nextMilestone: "Contract Finalization",
      nextPaymentDate: "TBD",
      totalPaid: 0,
      totalPending: 60000,
      roi: 0,
      engagementRate: 0,
      satisfactionScore: 0
    },
    {
      id: 4,
      sponsorName: "Pro Gaming Gear Elite",
      industry: "Gaming Accessories",
      website: "www.progaminggear.com",
      brandContact: "Lisa Wang",
      brandEmail: "lisa@progaminggear.com",
      brandPhone: "+1 (555) 456-7890",
      contractId: "PGG-2024-004", 
      totalAmount: 95000,
      monthlyPayment: 7916,
      currency: "USD",
      startDate: "2024-02-01",
      endDate: "2025-01-31",
      status: "active",
      tier: "gold",
      category: "Hardware",
      priority: "high",
      progressPercentage: 85,
      performanceScore: 94,
      description: "Comprehensive gaming accessories sponsorship with performance bonuses",
      goals: [
        "Tournament equipment usage",
        "Product reviews and unboxing",
        "Performance analytics sharing",
        "Brand ambassador activities"
      ],
      deliverables: [
        "Product placement",
        "Review content",
        "Tournament participation",
        "Analytics reports"
      ],
      kpis: [
        { name: "Tournament Wins", target: 5, current: 4, unit: "victories" },
        { name: "Review Views", target: 100000, current: 125000, unit: "views" },
        { name: "Brand Mentions", target: 100, current: 112, unit: "mentions" },
        { name: "Conversion Rate", target: 3, current: 3.8, unit: "%" }
      ],
      paymentTerms: "Monthly with performance bonuses",
      documentsCount: 10,
      notesCount: 8,
      lastUpdate: "5 hours ago",
      nextMilestone: "Quarterly Performance Review",
      nextPaymentDate: "2024-07-01",
      totalPaid: 39580,
      totalPending: 55420,
      roi: 410,
      engagementRate: 6.2,
      satisfactionScore: 96
    },
    {
      id: 5,
      sponsorName: "Cloud9 Gaming",
      industry: "Esports Organization",
      website: "www.cloud9.gg",
      brandContact: "Jake Thompson",
      brandEmail: "jake@cloud9.gg",
      brandPhone: "+1 (555) 567-8901",
      contractId: "C9-2023-005",
      totalAmount: 150000,
      monthlyPayment: 12500,
      currency: "USD",
      startDate: "2023-01-01",
      endDate: "2023-12-31",
      status: "ended",
      tier: "title",
      category: "Team Partnership",
      priority: "high",
      progressPercentage: 100,
      performanceScore: 98,
      description: "Full team partnership with exclusive content rights",
      goals: [
        "Team representation",
        "Content collaboration",
        "Tournament participation",
        "Brand integration"
      ],
      deliverables: [
        "Team branding",
        "Content series",
        "Event appearances",
        "Merchandise collaboration"
      ],
      kpis: [
        { name: "Content Views", target: 1000000, current: 1250000, unit: "views" },
        { name: "Tournament Wins", target: 3, current: 5, unit: "wins" },
        { name: "Brand Value", target: 20, current: 28, unit: "% increase" },
        { name: "Fan Engagement", target: 85, current: 92, unit: "% score" }
      ],
      paymentTerms: "Monthly payments completed",
      documentsCount: 24,
      notesCount: 48,
      lastUpdate: "3 months ago",
      nextMilestone: "Contract completed",
      nextPaymentDate: "Completed",
      totalPaid: 150000,
      totalPending: 0,
      roi: 520,
      engagementRate: 8.4,
      satisfactionScore: 98
    },
    {
      id: 6,
      sponsorName: "TechFlow Solutions",
      industry: "Software",
      website: "www.techflow.com",
      brandContact: "Maria Garcia",
      brandEmail: "maria@techflow.com",
      brandPhone: "+1 (555) 678-9012",
      contractId: "TFS-2023-006",
      totalAmount: 75000,
      monthlyPayment: 6250,
      currency: "USD",
      startDate: "2023-06-01",
      endDate: "2024-05-31",
      status: "ended",
      tier: "gold",
      category: "Technology",
      priority: "medium",
      progressPercentage: 100,
      performanceScore: 91,
      description: "Software development tools sponsorship",
      goals: [
        "Product demonstrations",
        "Tutorial creation",
        "Developer advocacy",
        "Community building"
      ],
      deliverables: [
        "Tutorial videos",
        "Blog posts",
        "Live coding sessions",
        "Tool reviews"
      ],
      kpis: [
        { name: "Tutorial Views", target: 50000, current: 68000, unit: "views" },
        { name: "Developer Signups", target: 500, current: 612, unit: "users" },
        { name: "Content Pieces", target: 24, current: 28, unit: "items" },
        { name: "Community Growth", target: 15, current: 19, unit: "%" }
      ],
      paymentTerms: "Monthly payments completed",
      documentsCount: 15,
      notesCount: 22,
      lastUpdate: "1 month ago",
      nextMilestone: "Contract completed",
      nextPaymentDate: "Completed",
      totalPaid: 75000,
      totalPending: 0,
      roi: 380,
      engagementRate: 6.8,
      satisfactionScore: 91
    }
  ];

  // Requested sponsorships data (sent and received)
  const requestedSponsorships = {
    sent: [
      {
        id: 101,
        sponsorName: "HyperX Gaming",
        industry: "Gaming Hardware",
        website: "www.hyperxgaming.com",
        brandContact: "Tom Wilson",
        brandEmail: "tom@hyperx.com",
        status: "pending",
        tier: "diamond",
        proposedAmount: 180000,
        currency: "USD",
        duration: "12 months",
        sentDate: "2024-06-15",
        lastUpdate: "2 days ago",
        responseStatus: "Under review",
        priority: "high",
        description: "Premium gaming peripherals partnership proposal",
        nextStep: "Awaiting brand response"
      },
      {
        id: 102,
        sponsorName: "Monster Energy",
        industry: "Beverage",
        website: "www.monsterenergy.com",
        brandContact: "Steve Miller",
        brandEmail: "steve@monster.com",
        status: "negotiation",
        tier: "gold",
        proposedAmount: 120000,
        currency: "USD",
        duration: "6 months",
        sentDate: "2024-06-10",
        lastUpdate: "1 week ago",
        responseStatus: "Counter-offer received",
        priority: "high",
        description: "Energy drink sponsorship for tournaments",
        nextStep: "Review counter-offer terms"
      }
    ],
    received: [
      {
        id: 201,
        sponsorName: "ASUS ROG",
        industry: "Computer Hardware",
        website: "www.asus.com/rog",
        brandContact: "Jennifer Lee",
        brandEmail: "jennifer@asus.com",
        status: "pending",
        tier: "title",
        proposedAmount: 250000,
        currency: "USD",
        duration: "24 months",
        receivedDate: "2024-06-18",
        lastUpdate: "1 day ago",
        responseStatus: "Awaiting our response",
        priority: "high",
        description: "Exclusive hardware partnership with custom builds",
        nextStep: "Internal review meeting scheduled"
      },
      {
        id: 202,
        sponsorName: "Discord",
        industry: "Communication Platform",
        website: "www.discord.com",
        brandContact: "Ryan Chen",
        brandEmail: "ryan@discord.com",
        status: "pending",
        tier: "silver",
        proposedAmount: 60000,
        currency: "USD",
        duration: "12 months",
        receivedDate: "2024-06-12",
        lastUpdate: "5 days ago",
        responseStatus: "Under consideration",
        priority: "medium",
        description: "Community platform partnership",
        nextStep: "Evaluate terms and conditions"
      }
    ]
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'title': return 'bg-gradient-to-r from-blue-700 to-red-600 text-white border-blue-600';
      case 'diamond': return 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-blue-500';
      case 'gold': return 'bg-gradient-to-r from-yellow-600 to-amber-600 text-white border-yellow-500';
      case 'silver': return 'bg-gradient-to-r from-gray-500 to-gray-600 text-white border-gray-400';
      case 'bronze': return 'bg-gradient-to-r from-orange-600 to-red-600 text-white border-orange-500';
      case 'custom': return 'bg-gradient-to-r from-blue-600 to-red-700 text-white border-blue-500';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'ended': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'negotiation': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'paused': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <Flame className="w-4 h-4 text-red-400" />;
      case 'medium': return <Zap className="w-4 h-4 text-yellow-400" />;
      case 'low': return <Timer className="w-4 h-4 text-blue-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const filteredSponsors = sponsors.filter(s => {
    const matchesStatus = filterStatus === "all" || s.status === filterStatus;
    const matchesSearch = searchQuery === "" || 
      s.sponsorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.brandContact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.contractId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">My Sponsors</h1>
            <p className="text-gray-400">Comprehensive sponsorship management and analytics</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button variant="outline" className="glass border border-white/10 hover:border-white/30">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-white/30">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <RouterLink href="/admin/sponsorships/create">
              <Button className="btn-primary hover:shadow-glow">
                <Plus className="w-4 h-4 mr-2" />
                New Sponsor
              </Button>
            </RouterLink>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-glow hover:transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                {stat.trend === "up" ? (
                  <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                ) : (
                  <ArrowDownRight className="w-5 h-5 text-red-400" />
                )}
              </div>
              <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
              <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
              <div className="flex items-center justify-between">
                <p className={`text-sm ${stat.trend === "up" ? "text-emerald-400" : "text-red-400"}`}>
                  {stat.change}
                </p>
                <p className="text-xs text-gray-500">{stat.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Revenue & Growth</h3>
              <div className="flex items-center space-x-2">
                <Button
                  size="sm"
                  variant={selectedTimeRange === "week" ? "default" : "ghost"}
                  onClick={() => setSelectedTimeRange("week")}
                  className="h-8"
                >
                  Week
                </Button>
                <Button
                  size="sm"
                  variant={selectedTimeRange === "month" ? "default" : "ghost"}
                  onClick={() => setSelectedTimeRange("month")}
                  className="h-8"
                >
                  Month
                </Button>
                <Button
                  size="sm"
                  variant={selectedTimeRange === "year" ? "default" : "ghost"}
                  onClick={() => setSelectedTimeRange("year")}
                  className="h-8"
                >
                  Year
                </Button>
              </div>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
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
                    dataKey="revenue" 
                    stroke="#8B5CF6" 
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sponsors" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', r: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sponsor Distribution */}
          <div className="glass-card p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-6">Sponsor Categories</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={sponsorDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sponsorDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)'
                    }} 
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {sponsorDistribution.map((category, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    <span className="text-sm text-gray-400">{category.name}</span>
                  </div>
                  <span className="text-sm text-white font-medium">{category.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="glass-card p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-6">Team Performance Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      stroke={metric.score >= 90 ? "#10B981" : metric.score >= 70 ? "#F59E0B" : "#EF4444"}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(metric.score / 100) * 226} 226`}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold">{metric.score}%</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400">{metric.metric}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="glass-card p-6 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <Tabs value={filterStatus} onValueChange={setFilterStatus} className="w-full lg:w-auto">
              <TabsList className="glass bg-white/5 border border-white/10">
                <TabsTrigger value="all">All ({sponsors.length})</TabsTrigger>
                <TabsTrigger value="active">Active ({sponsors.filter(s => s.status === 'active').length})</TabsTrigger>
                <TabsTrigger value="negotiation">Negotiation ({sponsors.filter(s => s.status === 'negotiation').length})</TabsTrigger>
                <TabsTrigger value="pending">Pending ({sponsors.filter(s => s.status === 'pending').length})</TabsTrigger>
                <TabsTrigger value="ended">Ended ({sponsors.filter(s => s.status === 'ended').length})</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search sponsors..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="glass bg-white/5 border-white/10 pl-10 w-64"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                className="glass border border-white/10"
              >
                {viewMode === "grid" ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              </Button>
              <Button variant="outline" size="sm" className="glass border border-white/10">
                <ListFilter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Sponsors Grid/List */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 lg:grid-cols-2 gap-6" : "space-y-6"}>
          {filteredSponsors.map((sponsor) => (
            <div key={sponsor.id} className="glass-card border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-glow overflow-hidden">
              {/* Card Header */}
              <div className="p-6 pb-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 glass-card bg-gradient-to-br from-blue-600 to-red-600 rounded-xl flex items-center justify-center">
                      <Building className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        {sponsor.sponsorName}
                        <Badge className={getTierColor(sponsor.tier)} variant="outline">
                          {sponsor.tier.toUpperCase()}
                        </Badge>
                      </h3>
                      <p className="text-gray-400 text-sm">{sponsor.industry}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-gray-500">ID: {sponsor.contractId}</span>
                        <Badge className={getStatusColor(sponsor.status)} variant="outline">
                          {sponsor.status.charAt(0).toUpperCase() + sponsor.status.slice(1)}
                        </Badge>
                        {getPriorityIcon(sponsor.priority)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RouterLink href={`/admin/sponsorship/${sponsor.id}`}>
                      <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </RouterLink>
                    <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Financial Overview */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Total Value</p>
                    <p className="text-xl font-bold text-white">${sponsor.totalAmount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{sponsor.currency}</p>
                  </div>
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Monthly</p>
                    <p className="text-xl font-bold text-emerald-400">
                      ${sponsor.monthlyPayment.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">/month</p>
                  </div>
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">ROI</p>
                    <p className="text-xl font-bold text-blue-600">{sponsor.roi}%</p>
                    <p className="text-xs text-gray-500">return</p>
                  </div>
                </div>

                {/* Progress & Performance */}
                <div className="space-y-3 mb-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Contract Progress</span>
                      <span className="text-sm text-white font-medium">{sponsor.progressPercentage}%</span>
                    </div>
                    <Progress value={sponsor.progressPercentage} className="h-2 bg-white/10" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Performance Score</span>
                      <span className="text-sm text-white font-medium">{sponsor.performanceScore}%</span>
                    </div>
                    <Progress value={sponsor.performanceScore} className="h-2 bg-white/10" />
                  </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {sponsor.kpis.slice(0, 4).map((kpi, index) => (
                    <div key={index} className="flex items-center justify-between p-2 glass-card bg-white/5 rounded-lg">
                      <span className="text-xs text-gray-400">{kpi.name}</span>
                      <span className="text-xs text-white font-medium">
                        {kpi.current}/{kpi.target} {kpi.unit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Contact & Details */}
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-400">
                      <UserCheck className="w-4 h-4" />
                      <span>{sponsor.brandContact}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-400">
                      <Mail className="w-4 h-4" />
                      <span className="truncate max-w-[150px]">{sponsor.brandEmail}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{sponsor.lastUpdate}</span>
                  </div>
                </div>

                {/* Milestones & Dates */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="glass-card p-3 bg-yellow-500/10 border border-yellow-500/30">
                    <div className="flex items-center space-x-2 mb-1">
                      <Target className="w-4 h-4 text-yellow-400" />
                      <p className="text-xs text-yellow-400 font-medium">Next Milestone</p>
                    </div>
                    <p className="text-sm text-white">{sponsor.nextMilestone}</p>
                  </div>
                  <div className="glass-card p-3 bg-emerald-500/10 border border-emerald-500/30">
                    <div className="flex items-center space-x-2 mb-1">
                      <CalendarCheck className="w-4 h-4 text-emerald-400" />
                      <p className="text-xs text-emerald-400 font-medium">Next Payment</p>
                    </div>
                    <p className="text-sm text-white">{sponsor.nextPaymentDate}</p>
                  </div>
                </div>

                {/* Goals & Deliverables Preview */}
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-2">Key Deliverables</p>
                  <div className="flex flex-wrap gap-2">
                    {sponsor.deliverables.slice(0, 3).map((deliverable, index) => (
                      <Badge key={index} variant="outline" className="bg-white/5 border-white/10 text-xs">
                        {deliverable}
                      </Badge>
                    ))}
                    {sponsor.deliverables.length > 3 && (
                      <Badge variant="outline" className="bg-white/5 border-white/10 text-xs">
                        +{sponsor.deliverables.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">{sponsor.documentsCount} docs</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">{sponsor.notesCount} notes</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="glass hover:bg-white/10"
                      onClick={() => {
                        showToast({
                          title: 'Email Sent',
                          description: `Email sent to ${sponsor.brandContact}`,
                          type: 'success'
                        });
                      }}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                    <RouterLink href={`/admin/sponsorship/${sponsor.id}`}>
                      <Button size="sm" className="glass bg-white/10 hover:bg-white/20">
                        View Details
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </RouterLink>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="glass border border-white/10 hover:border-blue-600/50 justify-start">
              <Trophy className="w-4 h-4 mr-2 text-blue-600" />
              Schedule Review Meeting
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-emerald-500/50 justify-start">
              <CircleDollarSign className="w-4 h-4 mr-2 text-emerald-400" />
              Process Payments
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-blue-500/50 justify-start">
              <BarChart3 className="w-4 h-4 mr-2 text-blue-400" />
              Generate Reports
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-orange-500/50 justify-start">
              <Sparkles className="w-4 h-4 mr-2 text-orange-400" />
              AI Insights
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}