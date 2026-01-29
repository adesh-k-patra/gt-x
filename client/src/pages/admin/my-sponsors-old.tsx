import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogBody } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  Percent
} from "lucide-react";
import { Link as RouterLink } from "wouter";
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart as RechartsPieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

export default function MySponsorPage() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedSponsorship, setSelectedSponsorship] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { showToast } = useToastNotification();
  
  const stats = [
    {
      title: "Total Value",
      value: "$245,000",
      change: "+18.2%",
      icon: DollarSign,
      color: "text-emerald-400"
    },
    {
      title: "Active Deals",
      value: "12",
      change: "+3",
      icon: Handshake,
      color: "text-purple-400"
    },
    {
      title: "Under Negotiation", 
      value: "4",
      change: "+1",
      icon: MessageSquare,
      color: "text-blue-400"
    },
    {
      title: "Completed",
      value: "8",
      change: "+2",
      icon: CheckCircle,
      color: "text-cyan-400"
    },
    {
      title: "Monthly Revenue",
      value: "$18,500",
      change: "+12%",
      icon: TrendingUp,
      color: "text-orange-400"
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "+5%",
      icon: Target,
      color: "text-yellow-400"
    }
  ];

  const sponsorships = [
    {
      id: 1,
      sponsorName: "GameTech Industries",
      brandContact: "Sarah Johnson",
      brandEmail: "sarah@gametech.com",
      contractId: "GTI-2024-001",
      totalAmount: 75000,
      monthlyPayment: 6250,
      currency: "USD",
      startDate: "2024-01-15",
      endDate: "2024-12-15",
      status: "active",
      category: "Hardware",
      priority: "high",
      progressPercentage: 78,
      description: "Comprehensive gaming hardware sponsorship including peripherals and streaming equipment",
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
      paymentTerms: "Monthly payment on 1st of each month",
      documentsCount: 8,
      notesCount: 12,
      lastUpdate: "2024-06-20"
    },
    {
      id: 2,
      sponsorName: "Energy Boost Co",
      brandContact: "Mike Chen", 
      brandEmail: "mike@energyboost.com",
      contractId: "EBC-2024-002",
      totalAmount: 45000,
      monthlyPayment: 7500,
      currency: "USD",
      startDate: "2024-03-01",
      endDate: "2024-08-31",
      status: "active",
      category: "Beverage",
      priority: "medium",
      progressPercentage: 92,
      description: "Energy drink brand partnership for gaming events and streaming",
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
      paymentTerms: "Bi-monthly payments",
      documentsCount: 5,
      notesCount: 8,
      lastUpdate: "2024-06-18"
    },
    {
      id: 3,
      sponsorName: "Streaming Solutions",
      brandContact: "Alex Rivera",
      brandEmail: "alex@streamingsolutions.com", 
      contractId: "SS-2024-003",
      totalAmount: 30000,
      monthlyPayment: 3000,
      currency: "USD",
      startDate: "2024-04-01",
      endDate: "2025-03-31",
      status: "negotiation",
      category: "Software",
      priority: "high",
      progressPercentage: 0,
      description: "Streaming software and platform partnership deal",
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
      paymentTerms: "Quarterly payments",
      documentsCount: 3,
      notesCount: 15,
      lastUpdate: "2024-06-25"
    },
    {
      id: 4,
      sponsorName: "Pro Gaming Gear",
      brandContact: "Lisa Wang",
      brandEmail: "lisa@progaminggear.com",
      contractId: "PGG-2024-004", 
      totalAmount: 25000,
      monthlyPayment: 0,
      currency: "USD",
      startDate: "2024-05-15",
      endDate: "2024-11-15",
      status: "ended",
      category: "Hardware",
      priority: "medium",
      progressPercentage: 100,
      description: "Gaming peripherals sponsorship with performance bonuses",
      goals: [
        "Tournament usage",
        "Product reviews",
        "Unboxing videos",
        "Performance analytics"
      ],
      deliverables: [
        "Product placement",
        "Review content",
        "Tournament participation",
        "Analytics reports"
      ],
      paymentTerms: "Lump sum + performance bonuses",
      documentsCount: 6,
      notesCount: 4,
      lastUpdate: "2024-06-10"
    },
    {
      id: 5,
      sponsorName: "Digital Arena Platform",
      brandContact: "Tom Bradley",
      brandEmail: "tom@digitalarena.com",
      contractId: "DAP-2024-005",
      totalAmount: 50000,
      monthlyPayment: 8333,
      currency: "USD", 
      startDate: "2024-06-01",
      endDate: "2024-11-30",
      status: "pending",
      category: "Platform",
      priority: "high",
      progressPercentage: 15,
      description: "Digital tournament platform exclusive partnership",
      goals: [
        "Platform exclusive participation",
        "Tournament hosting",
        "Community management",
        "Feature development input"
      ],
      deliverables: [
        "Exclusive tournaments",
        "Platform promotion",
        "Community engagement",
        "Feedback provision"
      ],
      paymentTerms: "Monthly payments after 30-day trial",
      documentsCount: 4,
      notesCount: 7,
      lastUpdate: "2024-06-22"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'ended': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'negotiation': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Hardware': return 'bg-purple-500/20 text-purple-400';
      case 'Software': return 'bg-blue-500/20 text-blue-400';
      case 'Beverage': return 'bg-orange-500/20 text-orange-400';
      case 'Platform': return 'bg-cyan-500/20 text-cyan-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'medium': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'low': return <CheckCircle className="w-4 h-4 text-green-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const filteredSponsorships = sponsorships.filter(s => 
    filterStatus === "all" || s.status === filterStatus
  );

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">My Sponsors</h1>
            <p className="text-secondary">Brands and companies sponsoring our team</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 lg:mt-0">
            <Button variant="outline" className="glass">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <RouterLink href="/admin/sponsorships/create">
              <Button className="glass-accent">
                <Plus className="w-4 h-4 mr-2" />
                New Sponsorship
              </Button>
            </RouterLink>

          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card border-glass hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-secondary text-sm font-medium">{stat.title}</p>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                    <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                  </div>
                  <div className={`p-3 glass-strong rounded-xl ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <Card className="glass-card border-glass">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <Tabs value={filterStatus} onValueChange={setFilterStatus} className="w-full lg:w-auto">
                <TabsList className="glass">
                  <TabsTrigger value="all">All ({sponsorships.length})</TabsTrigger>
                  <TabsTrigger value="active">Active ({sponsorships.filter(s => s.status === 'active').length})</TabsTrigger>
                  <TabsTrigger value="negotiation">Negotiation ({sponsorships.filter(s => s.status === 'negotiation').length})</TabsTrigger>
                  <TabsTrigger value="pending">Pending ({sponsorships.filter(s => s.status === 'pending').length})</TabsTrigger>
                  <TabsTrigger value="ended">Ended ({sponsorships.filter(s => s.status === 'ended').length})</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
                  <Input 
                    placeholder="Search sponsorships..." 
                    className="glass pl-10 w-64"
                  />
                </div>
                <Button variant="outline" size="sm" className="glass">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sponsorships List */}
        <div className="space-y-6">
          {filteredSponsorships.map((sponsorship) => (
            <Card key={sponsorship.id} className="glass-card border-glass hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 glass-accent rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {sponsorship.sponsorName.split(' ').map(word => word[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-white font-semibold text-xl">{sponsorship.sponsorName}</h3>
                        <Badge className={getStatusColor(sponsorship.status)}>
                          {sponsorship.status.charAt(0).toUpperCase() + sponsorship.status.slice(1)}
                        </Badge>
                        <Badge variant="outline" className={getCategoryColor(sponsorship.category)}>
                          {sponsorship.category}
                        </Badge>
                        {getPriorityIcon(sponsorship.priority)}
                      </div>
                      <div className="flex items-center space-x-4 text-secondary text-sm">
                        <span>Contract: {sponsorship.contractId}</span>
                        <span>•</span>
                        <span>{sponsorship.brandContact}</span>
                        <span>•</span>
                        <span>{new Date(sponsorship.startDate).toLocaleDateString()} - {new Date(sponsorship.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">
                        ${sponsorship.totalAmount.toLocaleString()}
                      </p>
                      <p className="text-secondary text-sm">
                        {sponsorship.monthlyPayment > 0 
                          ? `$${sponsorship.monthlyPayment.toLocaleString()}/month`
                          : 'Lump sum payment'
                        }
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RouterLink href={`/admin/sponsorship/${sponsorship.id}`}>
                        <Button variant="ghost" size="sm" className="glass">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </RouterLink>
                      <Button variant="ghost" size="sm" className="glass">
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="glass">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Progress and Goals */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-secondary text-sm">Overall Progress</span>
                    <span className="text-white text-sm font-medium">{sponsorship.progressPercentage}%</span>
                  </div>
                  <Progress value={sponsorship.progressPercentage} className="h-2 glass" />
                </div>

                {/* Key Information */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-medium mb-3">Key Goals</h4>
                    <div className="space-y-2">
                      {sponsorship.goals.slice(0, 3).map((goal, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          <span className="text-secondary">{goal}</span>
                        </div>
                      ))}
                      {sponsorship.goals.length > 3 && (
                        <div className="text-sm text-secondary">
                          +{sponsorship.goals.length - 3} more goals
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-3">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="glass text-xs">
                        <FileText className="w-3 h-3 mr-1" />
                        {sponsorship.documentsCount} Docs
                      </Button>
                      <Button variant="outline" size="sm" className="glass text-xs">
                        <MessageSquare className="w-3 h-3 mr-1" />
                        {sponsorship.notesCount} Notes
                      </Button>
                      <Dialog open={isDocumentDialogOpen} onOpenChange={setIsDocumentDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="glass text-xs">
                            <Upload className="w-3 h-3 mr-1" />
                            Upload Doc
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="glass-card border-glass">
                          <DialogHeader>
                            <DialogTitle className="text-white">Upload Document</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label className="text-white">Document Type</Label>
                              <Select>
                                <SelectTrigger className="glass">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="contract">Contract</SelectItem>
                                  <SelectItem value="amendment">Amendment</SelectItem>
                                  <SelectItem value="deliverable">Deliverable</SelectItem>
                                  <SelectItem value="report">Report</SelectItem>
                                  <SelectItem value="media">Media</SelectItem>
                                  <SelectItem value="proof">Proof</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label className="text-white">File or Link</Label>
                              <div className="space-y-2">
                                <Button variant="outline" className="glass w-full">
                                  <Upload className="w-4 h-4 mr-2" />
                                  Upload File
                                </Button>
                                <div className="flex items-center space-x-2">
                                  <hr className="flex-1 border-gray-600" />
                                  <span className="text-secondary text-sm">or</span>
                                  <hr className="flex-1 border-gray-600" />
                                </div>
                                <Input className="glass" placeholder="Paste document link" />
                              </div>
                            </div>
                            <div>
                              <Label className="text-white">Description</Label>
                              <Textarea className="glass" placeholder="Document description or notes" />
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline" onClick={() => setIsDocumentDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button className="glass-accent">
                                Upload Document
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Dialog open={isNoteDialogOpen} onOpenChange={setIsNoteDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="glass text-xs">
                            <Plus className="w-3 h-3 mr-1" />
                            Add Note
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-gray-900 border border-gray-800 text-white">
                          <DialogHeader>
                            <DialogTitle className="text-white">Add Update Note</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label className="text-white">Note Type</Label>
                              <Select>
                                <SelectTrigger className="glass">
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="team_note">Team Note</SelectItem>
                                  <SelectItem value="brand_note">Brand Note</SelectItem>
                                  <SelectItem value="milestone">Milestone</SelectItem>
                                  <SelectItem value="general">General Update</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label className="text-white">Note Content</Label>
                              <Textarea className="glass" placeholder="Enter your update note..." rows={4} />
                            </div>
                            <div className="flex items-center space-x-2">
                              <input type="checkbox" id="private" className="rounded" />
                              <Label htmlFor="private" className="text-white text-sm">Mark as private (internal only)</Label>
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline" onClick={() => setIsNoteDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button className="glass-accent">
                                Add Note
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-glass">
                  <div className="text-secondary text-sm">
                    Last updated: {new Date(sponsorship.lastUpdate).toLocaleDateString()}
                  </div>
                  <RouterLink href={`/admin/sponsorship/${sponsorship.id}`}>
                    <Button variant="outline" size="sm" className="glass">
                      View Details
                      <Eye className="w-4 h-4 ml-2" />
                    </Button>
                  </RouterLink>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}