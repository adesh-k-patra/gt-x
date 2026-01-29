import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
  Download
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Link as RouterLink } from "wouter";

export default function SponsorshipsPage() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSponsor, setSelectedSponsor] = useState<any>(null);
  const { toast } = useToast();
  
  const stats = [
    {
      title: "Total Revenue",
      value: "$125,000",
      change: "+24.8%",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Active Sponsors", 
      value: "8",
      change: "+2",
      icon: Building,
      trend: "up"
    },
    {
      title: "Monthly Target",
      value: "78%",
      change: "+12%",
      icon: Target,
      trend: "up"
    },
    {
      title: "Contract Renewals",
      value: "3",
      change: "-1",
      icon: Clock,
      trend: "down"
    }
  ];

  const sponsorships = [
    {
      id: "SP001",
      name: "GameTech Corp",
      logo: "/api/placeholder/80/80",
      tier: "Platinum",
      status: "active",
      contractValue: 45000,
      duration: "12 months",
      startDate: "2024-09-01",
      endDate: "2025-08-31",
      deliverables: ["Logo placement", "Social media posts", "Event appearance"],
      progress: 75,
      badges: ["Active", "Hardware"],
      description: "Leading gaming hardware manufacturer sponsoring our competitive team",
      contactPerson: "John Smith",
      contactEmail: "john.smith@gametech.com",
      performance: {
        socialReach: "2.5M impressions",
        eventAppearances: "8/10 completed",
        contentDelivered: "45/50 posts"
      }
    },
    {
      id: "SP002",
      name: "Energy Boost",
      logo: "/api/placeholder/80/80",
      tier: "Gold",
      status: "active",
      contractValue: 25000,
      duration: "6 months",
      startDate: "2024-11-01",
      endDate: "2025-04-30",
      deliverables: ["Product placement", "Stream integration", "Team jerseys"],
      progress: 60,
      badges: ["Active", "Beverage"],
      description: "Energy drink partner providing beverages for team and events",
      contactPerson: "Sarah Johnson",
      contactEmail: "sarah.j@energyboost.com",
      performance: {
        socialReach: "1.2M impressions",
        eventAppearances: "4/6 completed",
        contentDelivered: "20/30 posts"
      }
    },
    {
      id: "SP003",
      name: "TechGear Pro",
      logo: "/api/placeholder/80/80",
      tier: "Silver",
      status: "pending",
      contractValue: 15000,
      duration: "12 months",
      startDate: "2025-02-01",
      endDate: "2026-01-31",
      deliverables: ["Equipment usage", "Review videos", "Tournament branding"],
      progress: 0,
      badges: ["Pending", "Equipment"],
      description: "Professional gaming peripherals for competitive advantage",
      contactPerson: "Mike Chen",
      contactEmail: "mike.chen@techgear.com",
      performance: {
        socialReach: "0 impressions",
        eventAppearances: "0/12 completed",
        contentDelivered: "0/24 posts"
      }
    },
    {
      id: "SP004",
      name: "StreamPlatform+",
      logo: "/api/placeholder/80/80",
      tier: "Gold",
      status: "expiring",
      contractValue: 30000,
      duration: "12 months", 
      startDate: "2024-02-01",
      endDate: "2025-01-31",
      deliverables: ["Exclusive streams", "Platform promotion", "Creator program"],
      progress: 95,
      badges: ["Expiring", "Platform"],
      description: "Streaming platform partnership for exclusive content",
      contactPerson: "Emma Davis",
      contactEmail: "emma.d@streamplatform.com",
      performance: {
        socialReach: "5M impressions",
        eventAppearances: "11/12 completed",
        contentDelivered: "95/100 posts"
      }
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 rounded-none">Pending</Badge>;
      case 'expiring':
        return <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 rounded-none">Expiring Soon</Badge>;
      case 'completed':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 rounded-none">Completed</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 rounded-none">Unknown</Badge>;
    }
  };

  const getTierBadge = (tier: string) => {
    switch (tier) {
      case 'Platinum':
        return <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 rounded-none">Platinum</Badge>;
      case 'Gold':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 rounded-none">Gold</Badge>;
      case 'Silver':
        return <Badge className="bg-gray-400/20 text-gray-300 border-gray-400/30 rounded-none">Silver</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 rounded-none">{tier}</Badge>;
    }
  };

  const filteredSponsorships = sponsorships.filter(sponsor => {
    const matchesSearch = sponsor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sponsor.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || sponsor.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleRenew = (sponsorId: string) => {
    toast({
      title: "Renewal Initiated",
      description: `Contract renewal process started for ${sponsorId}.`,
    });
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Sponsorships</h1>
              <p className="text-gray-400">Manage your team's sponsorship partnerships</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <RouterLink href="/admin/sponsorships/create">
                <Button className="btn-primary rounded-none">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Sponsor
                </Button>
              </RouterLink>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 border border-white/10 rounded-none hover:border-red-500/50 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="p-3 glass-card bg-white/5 rounded-none">
                  <stat.icon className="w-6 h-6 text-red-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Sponsorship Revenue Chart Placeholder */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <h2 className="text-xl font-semibold text-white mb-6">Monthly Sponsorship Revenue</h2>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-3 text-gray-600" />
              <p>Revenue Chart</p>
            </div>
          </div>
        </div>

        {/* Active Sponsorships */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Active Sponsorships</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search sponsors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder-gray-400 w-64 rounded-none"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white rounded-none">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="expiring">Expiring Soon</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredSponsorships.map((sponsor) => (
              <div
                key={sponsor.id}
                className="glass-card p-6 border border-white/10 rounded-none hover:border-red-500/50 transition-all cursor-pointer"
                onClick={() => setSelectedSponsor(sponsor)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 glass-card bg-white/5 rounded-none flex items-center justify-center">
                      <Building className="w-10 h-10 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-white">{sponsor.name}</h3>
                        {getStatusBadge(sponsor.status)}
                        {getTierBadge(sponsor.tier)}
                        {sponsor.badges.map((badge, idx) => (
                          <Badge key={idx} variant="outline" className="border-white/20 text-gray-300 rounded-none">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-gray-400 text-sm mb-4">{sponsor.description}</p>
                      
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-400">Key Deliverables</span>
                          <span className="text-sm text-white font-medium">{sponsor.progress}%</span>
                        </div>
                        <Progress value={sponsor.progress} className="h-2 bg-white/10" />
                      </div>
                      
                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300">{sponsor.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300">Ends: {sponsor.endDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300">{sponsor.contactPerson}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">${sponsor.contractValue.toLocaleString()}</p>
                    <p className="text-sm text-gray-400 mt-1">Contract Value</p>
                    <div className="flex items-center gap-2 mt-4">
                      {sponsor.status === 'expiring' && (
                        <Button
                          size="sm"
                          className="bg-orange-500 hover:bg-orange-600 text-white rounded-none"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRenew(sponsor.id);
                          }}
                        >
                          Renew
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10 rounded-none"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-gray-400 hover:text-white rounded-none"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sponsor Details Dialog */}
        <Dialog open={!!selectedSponsor} onOpenChange={() => setSelectedSponsor(null)}>
          <DialogContent className="glass-card border border-white/10 bg-gray-900 text-white max-w-4xl rounded-none">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Sponsorship Details</DialogTitle>
              <DialogDescription className="text-gray-400">
                Complete sponsorship information and performance metrics
              </DialogDescription>
            </DialogHeader>
            {selectedSponsor && (
              <div className="space-y-6 mt-4">
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 glass-card bg-white/5 rounded-none flex items-center justify-center">
                    <Building className="w-12 h-12 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-white">{selectedSponsor.name}</h3>
                      {getStatusBadge(selectedSponsor.status)}
                      {getTierBadge(selectedSponsor.tier)}
                    </div>
                    <p className="text-gray-400">{selectedSponsor.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <p className="text-gray-400 text-sm mb-1">Contract Value</p>
                    <p className="text-2xl font-bold text-white">${selectedSponsor.contractValue.toLocaleString()}</p>
                  </div>
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <p className="text-gray-400 text-sm mb-1">Duration</p>
                    <p className="text-white font-medium">{selectedSponsor.duration}</p>
                    <p className="text-gray-400 text-sm">{selectedSponsor.startDate} - {selectedSponsor.endDate}</p>
                  </div>
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <p className="text-gray-400 text-sm mb-1">Progress</p>
                    <p className="text-2xl font-bold text-white">{selectedSponsor.progress}%</p>
                  </div>
                </div>
                
                <div className="glass-card p-4 border border-white/10 rounded-none">
                  <p className="text-gray-400 text-sm mb-3">Deliverables</p>
                  <div className="space-y-2">
                    {selectedSponsor.deliverables.map((item: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-white">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-4 h-4 text-yellow-400" />
                      <p className="text-gray-400 text-sm">Social Reach</p>
                    </div>
                    <p className="text-white font-medium">{selectedSponsor.performance.socialReach}</p>
                  </div>
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-blue-400" />
                      <p className="text-gray-400 text-sm">Event Appearances</p>
                    </div>
                    <p className="text-white font-medium">{selectedSponsor.performance.eventAppearances}</p>
                  </div>
                  <div className="glass-card p-4 border border-white/10 rounded-none">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-green-400" />
                      <p className="text-gray-400 text-sm">Content Delivered</p>
                    </div>
                    <p className="text-white font-medium">{selectedSponsor.performance.contentDelivered}</p>
                  </div>
                </div>
                
                <div className="glass-card p-4 border border-white/10 rounded-none">
                  <p className="text-gray-400 text-sm mb-2">Contact Information</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">{selectedSponsor.contactPerson}</p>
                      <p className="text-gray-400 text-sm">{selectedSponsor.contactEmail}</p>
                    </div>
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-none">
                      Send Email
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-3 justify-end">
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 rounded-none"
                    onClick={() => setSelectedSponsor(null)}
                  >
                    Close
                  </Button>
                  {selectedSponsor.status === 'expiring' && (
                    <Button
                      className="bg-orange-500 hover:bg-orange-600 text-white rounded-none"
                      onClick={() => {
                        handleRenew(selectedSponsor.id);
                        setSelectedSponsor(null);
                      }}
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Initiate Renewal
                    </Button>
                  )}
                  <Button
                    className="bg-red-500 hover:bg-red-600 text-white rounded-none"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Sponsorship
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}