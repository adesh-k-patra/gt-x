import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Eye,
  Edit,
  MessageSquare,
  Calendar,
  DollarSign,
  Users,
  Crown,
  Star,
  RefreshCw,
  Briefcase,
  Video,
  Target,
  Building,
  UserCheck
} from "lucide-react";

interface Contract {
  id: number;
  contractNumber: string;
  title: string;
  type: string;
  tier: "normal" | "pro";
  status: "active" | "ended" | "negotiation" | "expiring" | "signed" | "joining";
  memberName: string;
  memberAvatar: string;
  role: string;
  startDate: string;
  endDate: string;
  baseSalary: number;
  currency: string;
  games?: string[];
  daysUntilExpiry?: number;
  negotiationStage?: string;
  sponsorshipLevel?: string;
}

export default function AdminContracts() {
  const [location, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Get contract type config
  const getContractTypeConfig = (type: string) => {
    const configs: Record<string, { icon: any; color: string; label: string }> = {
      employment: { icon: Briefcase, color: "text-blue-400", label: "Employment" },
      player_transfer: { icon: Users, color: "text-green-400", label: "Player Transfer" },
      content_creator: { icon: Video, color: "text-purple-400", label: "Content Creator" },
      coaching: { icon: Target, color: "text-orange-400", label: "Coaching" },
      sponsorship: { icon: Building, color: "text-pink-400", label: "Sponsorship" },
      consultant: { icon: UserCheck, color: "text-yellow-400", label: "Consultant" }
    };
    return configs[type] || { icon: FileText, color: "text-gray-400", label: type };
  };

  // Get sponsorship level config
  const getSponsorshipLevelConfig = (level: string) => {
    const configs: Record<string, { color: string; bgColor: string; borderColor: string }> = {
      title: { color: "text-purple-400", bgColor: "bg-purple-500/20", borderColor: "border-purple-500/30" },
      diamond: { color: "text-cyan-400", bgColor: "bg-cyan-500/20", borderColor: "border-cyan-500/30" },
      gold: { color: "text-yellow-400", bgColor: "bg-yellow-500/20", borderColor: "border-yellow-500/30" },
      silver: { color: "text-gray-300", bgColor: "bg-gray-500/20", borderColor: "border-gray-500/30" },
      bronze: { color: "text-orange-400", bgColor: "bg-orange-500/20", borderColor: "border-orange-500/30" },
      custom: { color: "text-pink-400", bgColor: "bg-pink-500/20", borderColor: "border-pink-500/30" }
    };
    return configs[level] || { color: "text-gray-400", bgColor: "bg-gray-700", borderColor: "border-gray-600" };
  };

  // Mock data - replace with real API calls
  const contracts: Contract[] = [
    {
      id: 1,
      contractNumber: "CT-000001",
      title: "Main Player Contract",
      type: "employment",
      tier: "pro",
      status: "active",
      memberName: "Alex Chen",
      memberAvatar: "/api/placeholder/32/32",
      role: "Pro Player",
      startDate: "2024-01-15",
      endDate: "2025-01-15",
      baseSalary: 5000,
      currency: "USD",
      games: ["Valorant", "CS2"],
      daysUntilExpiry: 201
    },
    {
      id: 2,
      contractNumber: "CT-000002", 
      title: "Content Creator Agreement",
      type: "content_creator",
      tier: "normal",
      status: "negotiation",
      memberName: "Sarah Kim",
      memberAvatar: "/api/placeholder/32/32",
      role: "Content Creator",
      startDate: "2024-06-01",
      endDate: "2025-05-31",
      baseSalary: 2500,
      currency: "USD",
      games: ["League of Legends"],
      negotiationStage: "Salary Discussion"
    },
    {
      id: 3,
      contractNumber: "CT-000003",
      title: "Coaching Contract",
      type: "coaching",
      tier: "pro",
      status: "expiring",
      memberName: "Mike Johnson",
      memberAvatar: "/api/placeholder/32/32", 
      role: "Head Coach",
      startDate: "2024-01-01",
      endDate: "2024-07-15",
      baseSalary: 4000,
      currency: "USD",
      daysUntilExpiry: 15
    },
    {
      id: 4,
      contractNumber: "CT-000004",
      title: "Team Manager Contract",
      type: "employment",
      tier: "normal",
      status: "ended",
      memberName: "Emily Davis",
      memberAvatar: "/api/placeholder/32/32",
      role: "Team Manager",
      startDate: "2023-06-01",
      endDate: "2024-05-31",
      baseSalary: 3500,
      currency: "USD"
    },
    {
      id: 5,
      contractNumber: "CT-000005",
      title: "Assistant Coach Contract",
      type: "coaching",
      tier: "normal",
      status: "expiring",
      memberName: "David Park",
      memberAvatar: "/api/placeholder/32/32",
      role: "Assistant Coach",
      startDate: "2024-02-01",
      endDate: "2024-07-10",
      baseSalary: 3000,
      currency: "USD",
      daysUntilExpiry: 10
    },
    {
      id: 6,
      contractNumber: "CT-000006",
      title: "Pro Player Contract",
      type: "employment",
      tier: "pro",
      status: "negotiation",
      memberName: "Lisa Wang",
      memberAvatar: "/api/placeholder/32/32",
      role: "Pro Player",
      startDate: "2024-07-01",
      endDate: "2025-06-30",
      baseSalary: 6000,
      currency: "USD",
      games: ["Dota 2"],
      negotiationStage: "Final Review"
    },
    {
      id: 7,
      contractNumber: "CT-000007",
      title: "Analyst Contract",
      type: "employment",
      tier: "normal",
      status: "active",
      memberName: "Tom Chen",
      memberAvatar: "/api/placeholder/32/32",
      role: "Data Analyst",
      startDate: "2024-03-01",
      endDate: "2025-02-28",
      baseSalary: 2800,
      currency: "USD",
      daysUntilExpiry: 243
    },
    {
      id: 8,
      contractNumber: "CT-000008",
      title: "Streamer Contract",
      type: "content_creator",
      tier: "pro",
      status: "expiring",
      memberName: "Jake Wilson",
      memberAvatar: "/api/placeholder/32/32",
      role: "Streamer",
      startDate: "2024-01-01",
      endDate: "2024-07-05",
      baseSalary: 4500,
      currency: "USD",
      games: ["Fortnite", "Apex Legends"],
      daysUntilExpiry: 5
    },
    {
      id: 9,
      contractNumber: "CT-000009",
      title: "Player Transfer - Marcus Rodriguez",
      type: "player_transfer",
      tier: "pro",
      status: "active",
      memberName: "Marcus Rodriguez",
      memberAvatar: "/api/placeholder/32/32",
      role: "Star Player",
      startDate: "2024-02-15",
      endDate: "2026-02-14",
      baseSalary: 12000,
      currency: "USD",
      games: ["Valorant", "CS2"]
    },
    {
      id: 10,
      contractNumber: "CT-000010",
      title: "Red Bull Sponsorship Deal",
      type: "sponsorship",
      tier: "pro",
      status: "negotiation",
      memberName: "Red Bull Gaming",
      memberAvatar: "/api/placeholder/32/32",
      role: "Title Sponsor",
      startDate: "2024-08-01",
      endDate: "2025-07-31",
      baseSalary: 50000,
      currency: "USD",
      negotiationStage: "Terms Review",
      sponsorshipLevel: "title"
    },
    {
      id: 11,
      contractNumber: "CT-000011",
      title: "Strategy Consultant Agreement",
      type: "consultant",
      tier: "normal",
      status: "active",
      memberName: "Anna Martinez",
      memberAvatar: "/api/placeholder/32/32",
      role: "Esports Strategy Consultant",
      startDate: "2024-04-01",
      endDate: "2024-09-30",
      baseSalary: 8000,
      currency: "USD"
    }
  ];

  const tabs = [
    { id: "all", name: "All Contracts", count: contracts.length },
    { id: "active", name: "Active", count: contracts.filter(c => c.status === "active").length },
    { id: "ended", name: "Ended", count: contracts.filter(c => c.status === "ended").length },
    { id: "upcoming", name: "Upcoming (Signed, Joining)", count: contracts.filter(c => c.status === "negotiation" || c.status === "signed" || c.status === "joining").length },
    { id: "expiring", name: "Expiring Soon", count: contracts.filter(c => c.status === "expiring").length }
  ];

  const contractTypes = [
    { value: "all", label: "All Types" },
    { value: "employment", label: "Employment" },
    { value: "player_transfer", label: "Player Transfer" },
    { value: "content_creator", label: "Content Creator" },
    { value: "coaching", label: "Coaching" },
    { value: "sponsorship", label: "Sponsorship" },
    { value: "consultant", label: "Consultant" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-500/20 text-green-400 border-green-500/30",
      negotiation: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      expiring: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      ended: "bg-red-500/20 text-red-400 border-red-500/30",
      signed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      joining: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      draft: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return variants[status as keyof typeof variants] || variants.draft;
  };

  const getTierIcon = (tier: string) => {
    return tier === "pro" ? (
      <Crown className="w-4 h-4 text-yellow-400" />
    ) : (
      <Star className="w-4 h-4 text-blue-400" />
    );
  };

  const filteredContracts = contracts.filter(contract => {
    let matchesTab = false;
    if (activeTab === "all") {
      matchesTab = true;
    } else if (activeTab === "upcoming") {
      matchesTab = contract.status === "negotiation" || contract.status === "signed" || contract.status === "joining";
    } else {
      matchesTab = contract.status === activeTab;
    }
    
    const matchesSearch = contract.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "all" || contract.type === selectedType;
    const matchesStatus = selectedStatus === "all" || contract.status === selectedStatus;
    
    return matchesTab && matchesSearch && matchesType && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Brand Contracts</h1>
            <p className="text-white/80 mt-2">Manage all contracts with brands sponsoring our team</p>
          </div>
          <Button 
            className="btn-primary whitespace-nowrap"
            onClick={() => setLocation("/admin/contracts/create")}
          >
            <Plus className="w-4 h-4" />
            <span className="ml-2">Create Contract</span>
          </Button>
        </div>

        {/* Ending Contracts Dashboard */}
        <div className="card-glass p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-400" />
              Contracts Ending Soon
            </h2>
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
              {contracts.filter(c => c.status === "expiring").length} Contracts
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contracts
              .filter(c => c.status === "expiring")
              .sort((a, b) => (a.daysUntilExpiry || 0) - (b.daysUntilExpiry || 0))
              .slice(0, 3)
              .map((contract) => (
                <div key={contract.id} className="bg-gray-800/50 rounded-lg p-4 border border-orange-500/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={contract.memberAvatar} 
                        alt={contract.memberName}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="text-white font-medium text-sm">{contract.memberName}</p>
                        <p className="text-gray-400 text-xs">{contract.role}</p>
                      </div>
                    </div>
                    {getTierIcon(contract.tier)}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs">Contract</span>
                      <span className="text-white text-xs font-medium">{contract.contractNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs">Expires in</span>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs">
                        {contract.daysUntilExpiry} days
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-xs">End Date</span>
                      <span className="text-white text-xs">{new Date(contract.endDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-gray-700">
                    <Button 
                      size="sm" 
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs"
                      onClick={() => setLocation(`/admin/contract-renew/${contract.id}`)}
                    >
                      Renew Contract
                    </Button>
                  </div>
                </div>
              ))}
          </div>
          
          {contracts.filter(c => c.status === "expiring").length === 0 && (
            <div className="text-center py-8">
              <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No contracts ending soon</p>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { 
              title: "Total Contracts", 
              value: contracts.length, 
              icon: FileText, 
              color: "text-blue-400",
              bgColor: "bg-blue-500/10" 
            },
            { 
              title: "Active Contracts", 
              value: contracts.filter(c => c.status === "active").length, 
              icon: Users, 
              color: "text-green-400",
              bgColor: "bg-green-500/10" 
            },
            { 
              title: "Pro Tier", 
              value: contracts.filter(c => c.tier === "pro").length, 
              icon: Crown, 
              color: "text-yellow-400",
              bgColor: "bg-yellow-500/10" 
            },
            { 
              title: "Expiring Soon", 
              value: contracts.filter(c => c.status === "expiring").length, 
              icon: Calendar, 
              color: "text-orange-400",
              bgColor: "bg-orange-500/10" 
            }
          ].map((stat, index) => (
            <div key={index} className="card-glass hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Dark Navigation Tabs */}
        <div className="bg-gradient-to-b from-black to-gray-950 shadow-2xl border border-gray-800">
          <div className="bg-gradient-to-r from-gray-900/80 via-purple-900/20 to-gray-900/80 backdrop-blur-xl">
            <div className="grid grid-cols-4 h-20">
              {tabs.filter(tab => tab.id !== "expiring").map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-full flex items-center justify-between px-6 relative group border-b-4 transition-all duration-300 ${
                    activeTab === tab.id
                      ? tab.id === "active" 
                        ? "border-emerald-500 bg-gradient-to-b from-emerald-900/20 to-black shadow-inner" 
                        : tab.id === "ended" 
                        ? "border-rose-500 bg-gradient-to-b from-rose-900/20 to-black shadow-inner" 
                        : tab.id === "upcoming"
                        ? "border-sky-500 bg-gradient-to-b from-sky-900/20 to-black shadow-inner"
                        : "border-indigo-500 bg-gradient-to-b from-indigo-900/20 to-black shadow-inner"
                      : "border-transparent hover:bg-gray-900/50"
                  }`}
                >
                  <span className={`text-base font-semibold ${
                    activeTab === tab.id ? "text-white" : "text-gray-500 group-hover:text-gray-300"
                  }`}>
                    {tab.name}
                  </span>
                  <Badge className={`ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center border-0 text-xs font-bold transition-transform group-hover:scale-110 ${
                    activeTab === tab.id || true
                      ? tab.id === "active"
                        ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg"
                        : tab.id === "ended"
                        ? "bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-lg"
                        : tab.id === "upcoming"
                        ? "bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-lg"
                        : "bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg"
                      : ""
                  }`}>
                    {tab.count}
                  </Badge>
                  {/* Active Indicator Glow */}
                  {activeTab === tab.id && (
                    <div className={`absolute inset-x-0 bottom-0 h-1 opacity-50 ${
                      tab.id === "active"
                        ? "bg-gradient-to-r from-transparent via-emerald-400 to-transparent"
                        : tab.id === "ended"
                        ? "bg-gradient-to-r from-transparent via-rose-400 to-transparent"
                        : tab.id === "upcoming"
                        ? "bg-gradient-to-r from-transparent via-sky-400 to-transparent"
                        : "bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                    }`} />
                  )}
                  {/* Hover Effect Line */}
                  <div className={`absolute inset-x-0 bottom-0 h-[2px] opacity-0 group-hover:opacity-50 transition-opacity duration-300 ${
                    tab.id === "active"
                      ? "bg-gradient-to-r from-emerald-600 to-green-600"
                      : tab.id === "ended"
                      ? "bg-gradient-to-r from-rose-600 to-red-600"
                      : tab.id === "upcoming"
                      ? "bg-gradient-to-r from-sky-600 to-blue-600"
                      : "bg-gradient-to-r from-indigo-600 to-indigo-700"
                  }`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="card-glass mt-6">


          {/* Search and Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-white/40" />
              <Input
                placeholder="Search contracts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-black/20 border-white/20 text-white"
              />
            </div>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-black/20 border border-white/20 text-white px-3 py-2"
            >
              {contractTypes.map(type => (
                <option key={type.value} value={type.value} className="bg-black text-white">
                  {type.label}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-black/20 border border-white/20 text-white px-3 py-2"
            >
              <option value="all" className="bg-black text-white">All Status</option>
              <option value="active" className="bg-black text-white">Active</option>
              <option value="negotiation" className="bg-black text-white">In Negotiation</option>
              <option value="expiring" className="bg-black text-white">Expiring Soon</option>
              <option value="ended" className="bg-black text-white">Ended</option>
            </select>

            <Button variant="secondary" className="text-black whitespace-nowrap">
              <Filter className="w-4 h-4 text-black" />
              <span className="text-black ml-2">More Filters</span>
            </Button>
          </div>

          {/* Contracts Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Contract</th>
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Member</th>
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Type & Tier</th>
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Status</th>
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Duration</th>
                  <th className="text-left py-3 px-4 text-white/80 font-medium">Compensation</th>
                  <th className="text-right py-3 px-4 text-white/80 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map((contract) => (
                  <tr key={contract.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-blue-400" />
                          <span className="text-white font-medium">{contract.contractNumber}</span>
                        </div>
                        <p className="text-white/60 text-sm mt-1">{contract.title}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={contract.memberAvatar}
                          alt={contract.memberName}
                          className="w-8 h-8 bg-white/10"
                        />
                        <div>
                          <p className="text-white font-medium">{contract.memberName}</p>
                          <p className="text-white/60 text-sm">{contract.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2">
                            {(() => {
                              const typeConfig = getContractTypeConfig(contract.type);
                              const TypeIcon = typeConfig.icon;
                              return <TypeIcon className={`w-4 h-4 ${typeConfig.color}`} />;
                            })()}
                            <span className="text-white">{getContractTypeConfig(contract.type).label}</span>
                          </div>
                          <Badge className={contract.tier === 'pro' ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' : 'bg-gray-700 text-white/60 border-gray-600'}>
                            {contract.tier === 'pro' ? <Crown className="w-3 h-3 mr-1" /> : <Star className="w-3 h-3 mr-1" />}
                            {contract.tier.toUpperCase()}
                          </Badge>
                        </div>
                        {contract.type === 'sponsorship' && contract.sponsorshipLevel && (
                          <div className="flex items-center gap-2 ml-6">
                            <span className="text-white/60 text-xs">Level:</span>
                            <Badge className={`text-xs ${getSponsorshipLevelConfig(contract.sponsorshipLevel).bgColor} ${getSponsorshipLevelConfig(contract.sponsorshipLevel).color} ${getSponsorshipLevelConfig(contract.sponsorshipLevel).borderColor}`}>
                              {contract.sponsorshipLevel.toUpperCase()}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <Badge className={getStatusBadge(contract.status)}>
                          {contract.status === 'negotiation' ? 'In Negotiation' : contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                        </Badge>
                        {contract.status === 'negotiation' && contract.negotiationStage && (
                          <p className="text-yellow-400 text-xs mt-1">{contract.negotiationStage}</p>
                        )}
                        {contract.status === 'expiring' && contract.daysUntilExpiry && (
                          <p className="text-orange-400 text-xs mt-1">{contract.daysUntilExpiry} days left</p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-white text-sm">{new Date(contract.startDate).toLocaleDateString()}</p>
                        <p className="text-white/60 text-sm">to {new Date(contract.endDate).toLocaleDateString()}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        <span className="text-white font-medium">
                          {contract.baseSalary.toLocaleString()} {contract.currency}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm">per month</p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="secondary" 
                          size="sm"
                          className="text-black whitespace-nowrap"
                          style={{ color: '#000000', minWidth: '60px' }}
                          onClick={() => setLocation(`/admin/contract-details/${contract.id}`)}
                        >
                          <Eye className="w-3 h-3 text-black" />
                          <span className="text-black ml-1">View</span>
                        </Button>
                        {contract.status === 'expiring' && (
                          <Button 
                            size="sm"
                            className="bg-orange-600 hover:bg-orange-700 text-white whitespace-nowrap"
                            style={{ minWidth: '60px' }}
                            onClick={() => setLocation(`/admin/contract-renew/${contract.id}`)}
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span className="ml-1">Renew</span>
                          </Button>
                        )}
                        <Button 
                          variant="secondary" 
                          size="sm"
                          className="text-black whitespace-nowrap"
                          style={{ color: '#000000', minWidth: '60px' }}
                        >
                          <Edit className="w-3 h-3 text-black" />
                          <span className="text-black ml-1">Edit</span>
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="sm"
                          className="text-black whitespace-nowrap"
                          style={{ color: '#000000', minWidth: '60px' }}
                        >
                          <MessageSquare className="w-3 h-3 text-black" />
                          <span className="text-black ml-1">Chat</span>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredContracts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-white/40 mx-auto mb-4" />
              <h3 className="text-white font-medium mb-2">No contracts found</h3>
              <p className="text-white/60 mb-4">Create your first contract to get started</p>
              <Button className="btn-primary">
                <Plus className="w-4 h-4 mr-2" />
                Create Contract
              </Button>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}