import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToastNotification, toastPresets } from "@/hooks/use-toast-notification";
import { 
  Plus, 
  Award, 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  Calendar,
  Search,
  Filter,
  MoreHorizontal,
  Building,
  Users,
  Target,
  Eye,
  Edit,
  Archive,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Zap,
  Trophy,
  Briefcase,
  FileText,
  Download,
  Mail,
  Phone,
  Globe,
  MapPin,
  Shield,
  Star,
  ChevronRight,
  ExternalLink,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Activity,
  UserCheck,
  CircleDollarSign,
  Sparkles,
  Flame,
  Crown,
  Timer,
  CalendarCheck,
  CalendarX,
  Info,
  CheckCircle2,
  Percent,
  ListFilter,
  LayoutGrid,
  List,
  Send,
  Handshake,
  MessageSquare,
  Diamond,
  Gem
} from "lucide-react";
import { Link as RouterLink } from "wouter";
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar, ComposedChart } from "recharts";

interface Brand {
  id: string;
  name: string;
  logo?: string;
  industry: string;
  website: string;
  tier: "platinum" | "gold" | "silver" | "bronze" | "custom";
  status: "active" | "pending" | "expiring" | "completed" | "paused";
  contractValue: number;
  duration: string;
  startDate: string;
  endDate: string;
  deliverables: string[];
  progress: number;
  badges: string[];
  description: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  performance: {
    socialReach: string;
    eventAppearances: string;
    contentDelivered: string;
    roi: number;
    satisfactionScore: number;
  };
  kpis: {
    name: string;
    value: number;
    target: number;
    unit: string;
  }[];
  nextMilestone: string;
  totalPaid: number;
  totalPending: number;
}

export default function SponsorshipsPageRedesigned() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedTimeRange, setSelectedTimeRange] = useState("month");
  const { showToast } = useToastNotification();

  // Performance data for chart
  const performanceData = [
    { month: 'Jan', brands: 12, value: 125000, growth: 15 },
    { month: 'Feb', brands: 14, value: 145000, growth: 18 },
    { month: 'Mar', brands: 15, value: 165000, growth: 22 },
    { month: 'Apr', brands: 18, value: 185000, growth: 25 },
    { month: 'May', brands: 20, value: 215000, growth: 28 },
    { month: 'Jun', brands: 22, value: 245000, growth: 32 }
  ];

  // Brand category distribution
  const categoryDistribution = [
    { name: 'Technology', value: 30, brands: 8, color: '#8B5CF6' },
    { name: 'Gaming', value: 25, brands: 6, color: '#3B82F6' },
    { name: 'Lifestyle', value: 20, brands: 5, color: '#10B981' },
    { name: 'Energy', value: 15, brands: 3, color: '#F59E0B' },
    { name: 'Equipment', value: 10, brands: 2, color: '#EF4444' }
  ];

  const stats = [
    {
      title: "Partner Brands",
      value: "24",
      change: "+6 this quarter",
      icon: Building,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      trend: "up",
      subtitle: "Active partnerships"
    },
    {
      title: "Total Portfolio",
      value: "$485K",
      change: "+32.5%",
      icon: CircleDollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      trend: "up",
      subtitle: "Annual value"
    },
    {
      title: "Avg Performance",
      value: "92%",
      change: "+8%",
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      trend: "up",
      subtitle: "KPI achievement"
    },
    {
      title: "Renewal Rate",
      value: "87%",
      change: "+12%",
      icon: Shield,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      trend: "up",
      subtitle: "Contract retention"
    }
  ];

  const brands: Brand[] = [
    {
      id: "BR001",
      name: "TechCraft Global",
      industry: "Gaming Hardware",
      website: "www.techcraft.com",
      tier: "platinum",
      status: "active",
      contractValue: 150000,
      duration: "24 months",
      startDate: "2024-01-01",
      endDate: "2025-12-31",
      deliverables: ["Logo placement", "Social media posts", "Event appearance", "Product reviews", "Stream integration"],
      progress: 82,
      badges: ["Premium Partner", "Hardware"],
      description: "Premier gaming hardware manufacturer with exclusive team equipment sponsorship",
      contactPerson: "David Chen",
      contactEmail: "david.chen@techcraft.com",
      contactPhone: "+1 (555) 123-4567",
      performance: {
        socialReach: "3.5M impressions",
        eventAppearances: "12/15 completed",
        contentDelivered: "85/100 posts",
        roi: 325,
        satisfactionScore: 95
      },
      kpis: [
        { name: "Brand Visibility", value: 92, target: 85, unit: "%" },
        { name: "Sales Impact", value: 28, target: 20, unit: "% increase" },
        { name: "Engagement Rate", value: 5.8, target: 5.0, unit: "%" },
        { name: "Content Quality", value: 94, target: 90, unit: "score" }
      ],
      nextMilestone: "Q3 Product Launch Event",
      totalPaid: 75000,
      totalPending: 75000
    },
    {
      id: "BR002",
      name: "VitaBoost Energy",
      industry: "Sports Nutrition",
      website: "www.vitaboost.com",
      tier: "gold",
      status: "active",
      contractValue: 95000,
      duration: "12 months",
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      deliverables: ["Product placement", "Stream integration", "Team jerseys", "Social campaigns"],
      progress: 75,
      badges: ["Active", "Beverage Partner"],
      description: "Official energy drink sponsor providing premium nutrition for peak performance",
      contactPerson: "Emma Wilson",
      contactEmail: "emma.w@vitaboost.com",
      contactPhone: "+1 (555) 234-5678",
      performance: {
        socialReach: "2.1M impressions",
        eventAppearances: "8/10 completed",
        contentDelivered: "42/50 posts",
        roi: 280,
        satisfactionScore: 88
      },
      kpis: [
        { name: "Product Visibility", value: 88, target: 80, unit: "%" },
        { name: "Market Share", value: 15, target: 12, unit: "% growth" },
        { name: "Brand Recall", value: 72, target: 70, unit: "%" },
        { name: "Conversion", value: 3.2, target: 3.0, unit: "%" }
      ],
      nextMilestone: "Summer Tournament Series",
      totalPaid: 47500,
      totalPending: 47500
    },
    {
      id: "BR003",
      name: "StreamCore Pro",
      industry: "Streaming Platform",
      website: "www.streamcore.pro",
      tier: "gold",
      status: "expiring",
      contractValue: 80000,
      duration: "12 months",
      startDate: "2024-02-01",
      endDate: "2025-01-31",
      deliverables: ["Exclusive streams", "Platform promotion", "Creator program", "Analytics sharing"],
      progress: 95,
      badges: ["Expiring Soon", "Platform Partner"],
      description: "Leading streaming platform partnership with exclusive content rights",
      contactPerson: "Michael Torres",
      contactEmail: "m.torres@streamcore.pro",
      contactPhone: "+1 (555) 345-6789",
      performance: {
        socialReach: "5.8M impressions",
        eventAppearances: "14/15 completed",
        contentDelivered: "95/100 posts",
        roi: 410,
        satisfactionScore: 92
      },
      kpis: [
        { name: "Stream Hours", value: 320, target: 300, unit: "hrs/month" },
        { name: "Viewer Growth", value: 45, target: 35, unit: "% increase" },
        { name: "Engagement", value: 6.7, target: 6.0, unit: "avg score" },
        { name: "Retention", value: 78, target: 75, unit: "%" }
      ],
      nextMilestone: "Contract Renewal Meeting",
      totalPaid: 66000,
      totalPending: 14000
    },
    {
      id: "BR004",
      name: "EliteGear Systems",
      industry: "Gaming Peripherals",
      website: "www.elitegear.com",
      tier: "silver",
      status: "pending",
      contractValue: 45000,
      duration: "6 months",
      startDate: "2025-01-01",
      endDate: "2025-06-30",
      deliverables: ["Equipment usage", "Review videos", "Tournament branding"],
      progress: 0,
      badges: ["Pending", "Equipment"],
      description: "Innovative gaming peripherals for competitive advantage",
      contactPerson: "Sophie Martinez",
      contactEmail: "sophie@elitegear.com",
      contactPhone: "+1 (555) 456-7890",
      performance: {
        socialReach: "0 impressions",
        eventAppearances: "0/8 completed",
        contentDelivered: "0/40 posts",
        roi: 0,
        satisfactionScore: 0
      },
      kpis: [
        { name: "Brand Awareness", value: 0, target: 60, unit: "%" },
        { name: "Product Reviews", value: 0, target: 12, unit: "videos" },
        { name: "Tournament Wins", value: 0, target: 5, unit: "events" },
        { name: "Community Growth", value: 0, target: 1000, unit: "members" }
      ],
      nextMilestone: "Contract Signing",
      totalPaid: 0,
      totalPending: 45000
    },
    {
      id: "BR005",
      name: "CyberShield Security",
      industry: "Cybersecurity",
      website: "www.cybershield.io",
      tier: "custom",
      status: "active",
      contractValue: 60000,
      duration: "12 months",
      startDate: "2024-06-01",
      endDate: "2025-05-31",
      deliverables: ["Security advocacy", "Educational content", "Tool integration", "Webinars"],
      progress: 58,
      badges: ["Active", "Tech Partner"],
      description: "Comprehensive cybersecurity partnership for team and community protection",
      contactPerson: "Alex Johnson",
      contactEmail: "alex.j@cybershield.io",
      contactPhone: "+1 (555) 567-8901",
      performance: {
        socialReach: "1.5M impressions",
        eventAppearances: "5/8 completed",
        contentDelivered: "28/48 posts",
        roi: 220,
        satisfactionScore: 86
      },
      kpis: [
        { name: "Security Adoption", value: 72, target: 80, unit: "%" },
        { name: "Education Reach", value: 15000, target: 20000, unit: "users" },
        { name: "Tool Usage", value: 450, target: 500, unit: "daily active" },
        { name: "Incident Prevention", value: 98, target: 99, unit: "%" }
      ],
      nextMilestone: "Security Workshop Series",
      totalPaid: 30000,
      totalPending: 30000
    }
  ];

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'platinum': return <Crown className="w-5 h-5" />;
      case 'gold': return <Trophy className="w-5 h-5" />;
      case 'silver': return <Award className="w-5 h-5" />;
      case 'bronze': return <Shield className="w-5 h-5" />;
      case 'custom': return <Star className="w-5 h-5" />;
      default: return <Award className="w-5 h-5" />;
    }
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'platinum':
        return <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-500">PLATINUM</Badge>;
      case 'gold':
        return <Badge className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white border-yellow-500">GOLD</Badge>;
      case 'silver':
        return <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white border-gray-400">SILVER</Badge>;
      case 'bronze':
        return <Badge className="bg-gradient-to-r from-orange-600 to-red-600 text-white border-orange-500">BRONZE</Badge>;
      case 'custom':
        return <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-500">CUSTOM</Badge>;
      default:
        return <Badge variant="outline" className="border-white/20">{tier}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Active</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>;
      case 'expiring':
        return <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">Expiring Soon</Badge>;
      case 'completed':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Completed</Badge>;
      case 'paused':
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">Paused</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">Unknown</Badge>;
    }
  };

  const getPriorityColor = (progress: number) => {
    if (progress >= 80) return "text-emerald-400";
    if (progress >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const filteredBrands = brands.filter(brand => {
    const matchesSearch = searchQuery === "" ||
      brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.contactPerson.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || brand.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleRenew = (brandId: string) => {
    const brand = brands.find(b => b.id === brandId);
    showToast({
      title: "Renewal Initiated",
      description: `Contract renewal process started for ${brand?.name}`,
      type: "success"
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Brand Sponsorships</h1>
            <p className="text-gray-400">Manage partnership portfolio and brand relationships</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button variant="outline" className="glass border border-white/10 hover:border-white/30">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-white/30">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <RouterLink href="/admin/sponsorships/create">
              <Button className="btn-primary hover:shadow-glow">
                <Plus className="w-4 h-4 mr-2" />
                Add Sponsor
              </Button>
            </RouterLink>
          </div>
        </div>

        {/* Stats Grid */}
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
          {/* Performance Chart */}
          <div className="lg:col-span-2 glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Portfolio Performance</h3>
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
                <ComposedChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis yAxisId="left" stroke="#94A3B8" />
                  <YAxis yAxisId="right" orientation="right" stroke="#94A3B8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar yAxisId="left" dataKey="brands" fill="#3B82F6" />
                  <Area 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="value" 
                    stroke="#8B5CF6" 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    strokeWidth={2}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="growth" 
                    stroke="#10B981" 
                    strokeWidth={2}
                    dot={{ fill: '#10B981', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-gray-400">Brand Count</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full" />
                <span className="text-sm text-gray-400">Portfolio Value</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                <span className="text-sm text-gray-400">Growth Rate</span>
              </div>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="glass-card p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-6">Industry Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry, index) => (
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
              {categoryDistribution.map((category, index) => (
                <div key={index} className="flex items-center justify-between p-2 glass-card bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    <span className="text-sm text-gray-300">{category.name}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs text-gray-500">{category.brands} brands</span>
                    <span className="text-sm text-white font-medium">{category.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="glass-card p-6 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <Tabs value={filterStatus} onValueChange={setFilterStatus} className="w-full lg:w-auto">
              <TabsList className="glass bg-white/5 border border-white/10">
                <TabsTrigger value="all">All ({brands.length})</TabsTrigger>
                <TabsTrigger value="active">Active ({brands.filter(b => b.status === 'active').length})</TabsTrigger>
                <TabsTrigger value="pending">Pending ({brands.filter(b => b.status === 'pending').length})</TabsTrigger>
                <TabsTrigger value="expiring">Expiring ({brands.filter(b => b.status === 'expiring').length})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({brands.filter(b => b.status === 'completed').length})</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search brands..." 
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
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40 glass bg-white/5 border-white/10">
                  <SelectValue placeholder="Filter by tier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tiers</SelectItem>
                  <SelectItem value="platinum">Platinum</SelectItem>
                  <SelectItem value="gold">Gold</SelectItem>
                  <SelectItem value="silver">Silver</SelectItem>
                  <SelectItem value="bronze">Bronze</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Brands Grid/List */}
        <div className={viewMode === "grid" ? "grid grid-cols-1 lg:grid-cols-2 gap-6" : "space-y-6"}>
          {filteredBrands.map((brand) => (
            <div key={brand.id} className="glass-card border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-glow overflow-hidden">
              {/* Card Header */}
              <div className="p-6 pb-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 glass-card bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                      {getTierIcon(brand.tier)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-white">{brand.name}</h3>
                        {getTierBadge(brand.tier)}
                      </div>
                      <p className="text-gray-400 text-sm">{brand.industry}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-500">ID: {brand.id}</span>
                        {getStatusBadge(brand.status)}
                        {brand.badges.map((badge, idx) => (
                          <Badge key={idx} variant="outline" className="border-white/20 text-gray-300 text-xs">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="glass hover:bg-white/10"
                      onClick={() => window.open(brand.website, '_blank')}
                    >
                      <Globe className="w-4 h-4" />
                    </Button>
                    <RouterLink href={`/admin/sponsorship/${brand.id}`}>
                      <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </RouterLink>
                    <Button variant="ghost" size="sm" className="glass hover:bg-white/10">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{brand.description}</p>

                {/* Financial & Duration Info */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Contract Value</p>
                    <p className="text-lg font-bold text-white">${brand.contractValue.toLocaleString()}</p>
                  </div>
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">Duration</p>
                    <p className="text-lg font-bold text-white">{brand.duration}</p>
                  </div>
                  <div className="glass-card p-3 bg-white/5 border border-white/10">
                    <p className="text-xs text-gray-400 mb-1">ROI</p>
                    <p className={`text-lg font-bold ${getPriorityColor(brand.performance.roi)}`}>
                      {brand.performance.roi}%
                    </p>
                  </div>
                </div>

                {/* Progress & Performance */}
                <div className="space-y-3 mb-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Deliverables Progress</span>
                      <span className={`text-sm font-medium ${getPriorityColor(brand.progress)}`}>
                        {brand.progress}%
                      </span>
                    </div>
                    <Progress value={brand.progress} className="h-2 bg-white/10" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-400">Satisfaction Score</span>
                      <span className="text-sm text-white font-medium">{brand.performance.satisfactionScore}%</span>
                    </div>
                    <Progress 
                      value={brand.performance.satisfactionScore} 
                      className="h-2 bg-white/10"
                    />
                  </div>
                </div>

                {/* KPIs Grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {brand.kpis.slice(0, 4).map((kpi, index) => (
                    <div key={index} className="flex items-center justify-between p-2 glass-card bg-white/5 rounded-lg">
                      <span className="text-xs text-gray-400">{kpi.name}</span>
                      <div className="flex items-center space-x-1">
                        <span className={`text-xs font-medium ${kpi.value >= kpi.target ? 'text-emerald-400' : 'text-yellow-400'}`}>
                          {kpi.value}
                        </span>
                        <span className="text-xs text-gray-500">/{kpi.target} {kpi.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Contact & Performance */}
                <div className="flex items-center justify-between text-sm mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-gray-400">
                      <UserCheck className="w-4 h-4" />
                      <span>{brand.contactPerson}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Ends {brand.endDate}</span>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center p-2 glass-card bg-white/5 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Social Reach</p>
                    <p className="text-sm text-white font-medium">{brand.performance.socialReach}</p>
                  </div>
                  <div className="text-center p-2 glass-card bg-white/5 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Events</p>
                    <p className="text-sm text-white font-medium">{brand.performance.eventAppearances}</p>
                  </div>
                  <div className="text-center p-2 glass-card bg-white/5 rounded-lg">
                    <p className="text-xs text-gray-400 mb-1">Content</p>
                    <p className="text-sm text-white font-medium">{brand.performance.contentDelivered}</p>
                  </div>
                </div>

                {/* Next Milestone */}
                <div className="glass-card p-3 bg-yellow-500/10 border border-yellow-500/30 mb-4">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-yellow-400" />
                    <p className="text-xs text-yellow-400 font-medium">Next Milestone</p>
                  </div>
                  <p className="text-sm text-white mt-1">{brand.nextMilestone}</p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <CircleDollarSign className="w-4 h-4 text-emerald-400" />
                      <span className="text-sm text-gray-400">
                        ${brand.totalPaid.toLocaleString()} paid
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm text-gray-400">
                        ${brand.totalPending.toLocaleString()} pending
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {brand.status === 'expiring' && (
                      <Button
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRenew(brand.id);
                        }}
                      >
                        Renew
                      </Button>
                    )}
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="glass hover:bg-white/10"
                      onClick={() => {
                        showToast({
                          title: 'Email Sent',
                          description: `Email sent to ${brand.contactPerson}`,
                          type: 'success'
                        });
                      }}
                    >
                      <Mail className="w-4 h-4" />
                    </Button>
                    <RouterLink href={`/admin/sponsorship/${brand.id}`}>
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
          <h3 className="text-lg font-semibold text-white mb-4">Brand Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="glass border border-white/10 hover:border-purple-500/50 justify-start">
              <Handshake className="w-4 h-4 mr-2 text-purple-400" />
              Schedule Brand Meeting
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-emerald-500/50 justify-start">
              <FileText className="w-4 h-4 mr-2 text-emerald-400" />
              Generate Brand Report
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-blue-500/50 justify-start">
              <MessageSquare className="w-4 h-4 mr-2 text-blue-400" />
              Send Updates
            </Button>
            <Button variant="outline" className="glass border border-white/10 hover:border-orange-500/50 justify-start">
              <Sparkles className="w-4 h-4 mr-2 text-orange-400" />
              AI Recommendations
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}