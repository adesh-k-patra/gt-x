import { useState } from "react";
import { useLocation } from "wouter";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  MessageSquare,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  FileText,
  Crown,
  Star,
  Calendar,
  DollarSign,
  User
} from "lucide-react";

interface Contract {
  id: number;
  contractNumber: string;
  title: string;
  type: string;
  tier: "normal" | "pro";
  status: "active" | "ended" | "negotiation" | "expiring";
  organizationName: string;
  ownerName: string;
  ownerAvatar: string;
  startDate: string;
  endDate: string;
  baseSalary: number;
  currency: string;
  lastActivity: string;
  unreadMessages: number;
  daysUntilExpiry?: number;
  negotiationStage?: string;
}

export default function MemberContracts() {
  const [location, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Mock contract data for member view
  const contracts: Contract[] = [
    {
      id: 1,
      contractNumber: "CT-000001",
      title: "Main Player Contract",
      type: "employment",
      tier: "pro",
      status: "active",
      organizationName: "Team Phoenix",
      ownerName: "Sarah Johnson",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2024-01-15",
      endDate: "2025-01-15",
      baseSalary: 5000,
      currency: "USD",
      lastActivity: "2 hours ago",
      unreadMessages: 2,
      daysUntilExpiry: 201
    },
    {
      id: 2,
      contractNumber: "CT-000002",
      title: "Content Creator Agreement",
      type: "content_creator",
      tier: "normal",
      status: "negotiation",
      organizationName: "StreamCorp",
      ownerName: "Mike Chen",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2024-06-01",
      endDate: "2025-05-31",
      baseSalary: 2500,
      currency: "USD",
      lastActivity: "1 day ago",
      unreadMessages: 5,
      negotiationStage: "Finalizing Terms"
    },
    {
      id: 3,
      contractNumber: "CT-000003",
      title: "Tournament Participation",
      type: "consultant",
      tier: "normal",
      status: "ended",
      organizationName: "ESports Pro League",
      ownerName: "Alex Rivera",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2023-11-01",
      endDate: "2024-05-31",
      baseSalary: 1500,
      currency: "USD",
      lastActivity: "3 weeks ago",
      unreadMessages: 0
    },
    {
      id: 4,
      contractNumber: "CT-000004",
      title: "Streamer Contract",
      type: "content_creator",
      tier: "pro",
      status: "expiring",
      organizationName: "Gaming Hub",
      ownerName: "Jennifer Lee",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2024-01-01",
      endDate: "2024-07-10",
      baseSalary: 4000,
      currency: "USD",
      lastActivity: "5 hours ago",
      unreadMessages: 3,
      daysUntilExpiry: 10
    },
    {
      id: 5,
      contractNumber: "CT-000005",
      title: "Brand Ambassador",
      type: "sponsorship",
      tier: "normal",
      status: "expiring",
      organizationName: "TechGear Pro",
      ownerName: "David Park",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2024-02-01",
      endDate: "2024-07-05",
      baseSalary: 3000,
      currency: "USD",
      lastActivity: "1 week ago",
      unreadMessages: 1,
      daysUntilExpiry: 5
    },
    {
      id: 6,
      contractNumber: "CT-000006",
      title: "Coach Contract",
      type: "coaching",
      tier: "normal",
      status: "negotiation",
      organizationName: "Elite Gaming Academy",
      ownerName: "Robert Kim",
      ownerAvatar: "/api/placeholder/32/32",
      startDate: "2024-07-01",
      endDate: "2025-06-30",
      baseSalary: 3500,
      currency: "USD",
      lastActivity: "30 minutes ago",
      unreadMessages: 7,
      negotiationStage: "Salary Discussion"
    }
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

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "active", label: "Active" },
    { value: "negotiation", label: "In Negotiation" },
    { value: "expiring", label: "Expiring Soon" },
    { value: "ended", label: "Ended" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "negotiation": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "expiring": return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "ended": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <CheckCircle className="w-4 h-4" />;
      case "negotiation": return <Clock className="w-4 h-4" />;
      case "expiring": return <AlertCircle className="w-4 h-4" />;
      case "ended": return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredContracts = contracts.filter(contract => {
    return (
      (selectedStatus === "all" || contract.status === selectedStatus) &&
      (selectedType === "all" || contract.type === selectedType) &&
      (searchTerm === "" || 
       contract.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
       contract.organizationName.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  const handleViewDetails = (contract: Contract) => {
    setLocation(`/contract-view/${contract.id}`);
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">My Contracts</h1>
          <p className="text-white/80 mt-2">View and manage your employment agreements</p>
        </div>

        {/* Ending Contracts Dashboard */}
        <div className="card-glass p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-orange-400" />
              Your Contracts Ending Soon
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
                        src={contract.ownerAvatar} 
                        alt={contract.ownerName}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="text-white font-medium text-sm">{contract.organizationName}</p>
                        <p className="text-gray-400 text-xs">{contract.type.replace('_', ' ')}</p>
                      </div>
                    </div>
                    {contract.tier === "pro" ? (
                      <FileText className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <FileText className="w-4 h-4 text-blue-400" />
                    )}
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
                      onClick={() => window.location.href = `/contract-view/${contract.id}`}
                    >
                      View & Negotiate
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

        {/* Filters */}
        <div className="card-glass">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 w-4 h-4" />
              <Input
                placeholder="Search contracts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-black/20 border-white/20 text-white"
              />
            </div>
            
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
              >
                {statusOptions.map(option => (
                  <option key={option.value} value={option.value} className="bg-black text-white">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-black/20 border border-white/20 text-white px-3 py-2"
              >
                {contractTypes.map(option => (
                  <option key={option.value} value={option.value} className="bg-black text-white">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            <Button variant="secondary" className="text-black" style={{ color: '#000000' }}>
              <Filter className="w-4 h-4 mr-2 text-black" />
              <span className="text-black">Advanced</span>
            </Button>
          </div>
        </div>

        {/* Contracts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredContracts.map((contract) => (
            <div key={contract.id} className="card-glass hover-3d">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-purple-600 flex items-center justify-center text-white font-bold">
                    {contract.tier === "pro" ? (
                      <Crown className="w-5 h-5 text-yellow-400" />
                    ) : (
                      <Star className="w-5 h-5 text-blue-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{contract.title}</h3>
                    <p className="text-white/60 text-sm">{contract.contractNumber}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={`${getStatusColor(contract.status)} border`}>
                    {getStatusIcon(contract.status)}
                    <span className="ml-1 capitalize">{contract.status}</span>
                  </Badge>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-white/80">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{contract.organizationName}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-sm">{contract.ownerName}</span>
                </div>
                
                <div className="flex items-center gap-4 text-white/80 text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{contract.startDate} - {contract.endDate}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-white/80">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm font-medium">{contract.baseSalary.toLocaleString()} {contract.currency}/month</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-4 text-white/60 text-sm">
                  <span>Updated {contract.lastActivity}</span>
                  {contract.unreadMessages > 0 && (
                    <div className="flex items-center gap-1 text-red-400">
                      <MessageSquare className="w-4 h-4" />
                      <span>{contract.unreadMessages} unread</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleViewDetails(contract)}
                    className="text-black"
                    style={{ color: '#000000' }}
                  >
                    <Eye className="w-4 h-4 mr-1 text-black" />
                    <span className="text-black">View</span>
                  </Button>
                  <Button size="sm" className="btn-primary">
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Chat
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredContracts.length === 0 && (
          <div className="card-glass text-center py-12">
            <FileText className="w-16 h-16 text-white/40 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No contracts found</h3>
            <p className="text-white/60">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Contract Details Modal */}
        {showDetailsModal && selectedContract && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="card-glass max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-white">Contract Details</h3>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowDetailsModal(false)}
                  className="text-black"
                  style={{ color: '#000000' }}
                >
                  <XCircle className="w-4 h-4 text-black" />
                </Button>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white font-medium mb-3">Basic Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-white/60">Contract Number:</span> <span className="text-white">{selectedContract.contractNumber}</span></p>
                      <p><span className="text-white/60">Title:</span> <span className="text-white">{selectedContract.title}</span></p>
                      <p><span className="text-white/60">Type:</span> <span className="text-white capitalize">{selectedContract.type.replace('_', ' ')}</span></p>
                      <p><span className="text-white/60">Organization:</span> <span className="text-white">{selectedContract.organizationName}</span></p>
                      <p><span className="text-white/60">Contract Owner:</span> <span className="text-white">{selectedContract.ownerName}</span></p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-3">Financial Terms</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="text-white/60">Base Salary:</span> <span className="text-white">{selectedContract.baseSalary.toLocaleString()} {selectedContract.currency}/month</span></p>
                      <p><span className="text-white/60">Start Date:</span> <span className="text-white">{selectedContract.startDate}</span></p>
                      <p><span className="text-white/60">End Date:</span> <span className="text-white">{selectedContract.endDate}</span></p>
                      <p><span className="text-white/60">Status:</span> 
                        <Badge className={`ml-2 ${getStatusColor(selectedContract.status)} border`}>
                          {getStatusIcon(selectedContract.status)}
                          <span className="ml-1 capitalize">{selectedContract.status}</span>
                        </Badge>
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button className="btn-primary flex-1">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Open Chat
                  </Button>
                  <Button variant="secondary" className="text-black" style={{ color: '#000000' }}>
                    <Download className="w-4 h-4 mr-2 text-black" />
                    <span className="text-black">Download PDF</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MemberLayout>
  );
}