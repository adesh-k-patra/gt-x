import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText,
  Calendar,
  DollarSign,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Star,
  Award,
  Shield,
  Send,
  Edit,
  ArrowRight,
  Handshake,
  Target,
  Trophy,
  Crown,
  Plus,
  RefreshCw
} from "lucide-react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalCard,
  ModalInfoRow,
  ModalDivider
} from "@/components/ui/modal";
import {
  SmartDialog as Dialog,
  SmartDialogContent as DialogContent,
  SmartDialogDescription as DialogDescription,
  SmartDialogHeader as DialogHeader,
  SmartDialogTitle as DialogTitle,
  SmartDialogTrigger as DialogTrigger,
  SmartDialogFooter as DialogFooter,
  SmartDialogBody as DialogBody,
} from "@/components/ui/smart-dialog";

interface ContractOffer {
  id: number;
  title: string;
  type: string;
  sender: string;
  senderLogo: string;
  status: string;
  dateReceived: string;
  proposedTerms: string;
  baseCompensation: number;
  currency: string;
  contractPeriod: string;
  description: string;
  proposedGoals: Array<{ name: string; target: string; unit: string }>;
  benefits: string[];
  clauses: string[];
  priority: string;
  deadline: string;
}

export default function MemberOffersContractsPage() {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState("pending");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedSender, setSelectedSender] = useState("all");
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<ContractOffer | null>(null);
  const [showCounterOfferModal, setShowCounterOfferModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Sample offers and contracts data - including rejected and expired
  const allOffers = [
    {
      id: 1,
      title: "Team Liquid Player Contract - Season 2025",
      type: "Esports Team Offer",
      sender: "Team Liquid",
      senderLogo: "/api/placeholder/40/40",
      status: "new",
      dateReceived: "2025-01-25",
      proposedTerms: "€150k/year + performance bonuses",
      baseCompensation: 150000,
      currency: "EUR",
      contractPeriod: "12 months",
      description: "Professional player contract for Valorant competitive team",
      proposedGoals: [
        { name: "Maintain 3.5 K/D in official matches", target: "3.5", unit: "ratio" },
        { name: "Participate in weekly team practice", target: "20", unit: "hours/week" },
        { name: "Represent team in tournaments", target: "8", unit: "tournaments/year" }
      ],
      benefits: [
        "Performance bonuses up to €50k",
        "Travel and accommodation coverage",
        "Team merchandise and equipment",
        "Media training and PR support",
        "Health insurance coverage"
      ],
      clauses: [
        "Exclusive player representation",
        "Image and streaming rights shared",
        "90-day termination notice",
        "Transfer clause: €200k buyout"
      ],
      priority: "high",
      deadline: "2025-02-01"
    },
    {
      id: 2,
      title: "Logitech Gaming Sponsorship Deal",
      type: "Sponsorship Offer",
      sender: "Logitech Gaming",
      senderLogo: "/api/placeholder/40/40",
      status: "reviewed",
      dateReceived: "2025-01-22",
      proposedTerms: "50% revenue share + product sponsorship",
      baseCompensation: 24000,
      currency: "USD",
      contractPeriod: "6 months",
      description: "Equipment sponsorship with streaming revenue sharing",
      proposedGoals: [
        { name: "Stream 20 hours per week", target: "20", unit: "hours/week" },
        { name: "Showcase Logitech products", target: "5", unit: "times/stream" },
        { name: "Social media mentions", target: "10", unit: "posts/month" }
      ],
      benefits: [
        "Free gaming peripherals worth $2000",
        "Monthly product allocations",
        "Co-branded content opportunities",
        "Event appearance fees"
      ],
      clauses: [
        "Non-compete with rival brands",
        "Content approval requirements",
        "Minimum streaming hours obligation"
      ],
      priority: "medium",
      deadline: "2025-01-30"
    },
    {
      id: 3,
      title: "Content Creator Partnership - GT Network",
      type: "Partnership Offer",
      sender: "GT Network",
      senderLogo: "/api/placeholder/40/40",
      status: "countered",
      dateReceived: "2025-01-20",
      proposedTerms: "Revenue sharing + creative freedom",
      baseCompensation: 36000,
      currency: "USD",
      contractPeriod: "18 months",
      description: "Long-term content creation partnership with creative control",
      proposedGoals: [
        { name: "Create 3 videos per week", target: "3", unit: "videos/week" },
        { name: "Maintain 100k+ views average", target: "100000", unit: "views/video" },
        { name: "Engage with community", target: "85", unit: "% engagement rate" }
      ],
      benefits: [
        "70% revenue share on content",
        "Production budget allocation",
        "Cross-promotion opportunities",
        "Merchandise collaboration"
      ],
      clauses: [
        "Content exclusivity on platform",
        "Brand-safe content requirements",
        "Performance milestone bonuses"
      ],
      priority: "high",
      deadline: "2025-01-28"
    },
    {
      id: 4,
      title: "Cloud9 Academy Team - Development Program",
      type: "Team Offer",
      sender: "Cloud9",
      senderLogo: "/api/placeholder/40/40",
      status: "rejected",
      dateReceived: "2025-01-15",
      proposedTerms: "$80k/year + training",
      baseCompensation: 80000,
      currency: "USD",
      contractPeriod: "24 months",
      description: "Academy team position with development program",
      proposedGoals: [
        { name: "Complete training modules", target: "12", unit: "modules/year" },
        { name: "Participate in scrims", target: "15", unit: "hours/week" }
      ],
      benefits: [
        "Mentorship from main team",
        "Skills development program",
        "Potential promotion to main roster"
      ],
      clauses: [
        "2-year commitment requirement",
        "Non-compete clause",
        "Relocation required"
      ],
      priority: "medium",
      deadline: "2025-01-20"
    },
    {
      id: 5,
      title: "Monster Energy Sponsorship",
      type: "Sponsorship Offer",
      sender: "Monster Energy",
      senderLogo: "/api/placeholder/40/40",
      status: "expired",
      dateReceived: "2025-01-10",
      proposedTerms: "$3k/month + event bonuses",
      baseCompensation: 36000,
      currency: "USD",
      contractPeriod: "12 months",
      description: "Energy drink sponsorship with event appearances",
      proposedGoals: [
        { name: "Event appearances", target: "6", unit: "events/year" },
        { name: "Social media posts", target: "20", unit: "posts/month" }
      ],
      benefits: [
        "Product supply",
        "Event travel coverage",
        "Bonus for tournament wins"
      ],
      clauses: [
        "Exclusive energy drink partner",
        "Brand representation requirements"
      ],
      priority: "low",
      deadline: "2025-01-17"
    },
    {
      id: 6,
      title: "FaZe Clan Content Creator",
      type: "Partnership Offer",
      sender: "FaZe Clan",
      senderLogo: "/api/placeholder/40/40",
      status: "rejected",
      dateReceived: "2025-01-05",
      proposedTerms: "Revenue share + brand partnership",
      baseCompensation: 60000,
      currency: "USD",
      contractPeriod: "12 months",
      description: "Join FaZe Clan as official content creator",
      proposedGoals: [
        { name: "Upload weekly content", target: "4", unit: "videos/week" },
        { name: "Collaborate with team", target: "2", unit: "videos/month" }
      ],
      benefits: [
        "FaZe brand association",
        "Merchandise revenue share",
        "Content support team"
      ],
      clauses: [
        "Content exclusivity",
        "Brand guidelines adherence",
        "Minimum content requirements"
      ],
      priority: "high",
      deadline: "2025-01-12"
    }
  ];

  // Active offers (pending, new, reviewed, countered)
  const activeOffers = allOffers.filter(offer => 
    ["new", "reviewed", "countered"].includes(offer.status)
  );

  // All past offers including rejected and expired
  const pastOffers = allOffers.filter(offer => 
    ["rejected", "expired", "accepted"].includes(offer.status)
  );

  const activeContracts = [
    {
      id: 1,
      title: "Current Gaming Sponsorship",
      type: "Sponsorship Contract",
      party: "HyperX Gaming",
      status: "active",
      startDate: "2024-06-01",
      endDate: "2025-05-31",
      monthlyValue: 2400,
      currency: "USD",
      progress: 75,
      nextMilestone: "Q1 Review Meeting",
      milestoneDate: "2025-02-15"
    },
    {
      id: 2,
      title: "Content Creation Agreement",
      type: "Partnership Contract",
      party: "StreamLabs",
      status: "active",
      startDate: "2024-09-01",
      endDate: "2025-08-31",
      monthlyValue: 1800,
      currency: "USD",
      progress: 60,
      nextMilestone: "Content Delivery",
      milestoneDate: "2025-02-01"
    }
  ];

  const pastContracts = [
    {
      id: 1,
      title: "Rookie Player Contract",
      type: "Team Contract",
      party: "Rising Stars Esports",
      status: "completed",
      startDate: "2023-01-01",
      endDate: "2024-12-31",
      totalValue: 48000,
      currency: "USD",
      completionRate: 100,
      finalRating: "Excellent"
    },
    {
      id: 2,
      title: "Equipment Sponsorship",
      type: "Sponsorship Contract",
      party: "Razer Gaming",
      status: "terminated",
      startDate: "2023-06-01",
      endDate: "2024-01-15",
      totalValue: 12000,
      currency: "USD",
      completionRate: 65,
      terminationReason: "Mutual Agreement"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'reviewed': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'accepted': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'countered': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'expired': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'terminated': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <Plus className="w-4 h-4" />;
      case 'reviewed': return <Eye className="w-4 h-4" />;
      case 'accepted': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      case 'countered': return <RefreshCw className="w-4 h-4" />;
      case 'expired': return <AlertTriangle className="w-4 h-4" />;
      case 'active': return <CheckCircle className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'terminated': return <XCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'ended': return <AlertTriangle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const getOfferTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'contract': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'sponsorship': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'partnership': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'endorsement': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'collaboration': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const handleAcceptOffer = (offer: any) => {
    apiRequest("POST", `/api/member/offers/${offer.id}/accept`, {})
      .then(() => {
        toast({
          title: "Offer Accepted",
          description: `You have successfully accepted the ${offer.type} offer from ${offer.organization}.`,
        });
        // Refresh offers or update state
        window.location.reload();
      })
      .catch(error => {
        toast({
          title: "Error",
          description: error.message || "Failed to accept offer. Please try again.",
          variant: "destructive",
        });
      });
  };

  const handleRejectOffer = (offer: any) => {
    setSelectedOffer(offer);
    setShowRejectModal(true);
  };

  const handleCounterOffer = (offer: any) => {
    setSelectedOffer(offer);
    setShowCounterOfferModal(true);
  };

  const openOfferDetails = (offer: any) => {
    setSelectedOffer(offer);
    setShowOfferModal(true);
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Handshake className="w-8 h-8 mr-3 text-blue-400" />
              My Offers & Contracts
            </h1>
            <p className="text-white/80 mt-2">Manage incoming offers and track your active contracts</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export History
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-black border border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Pending Offers</p>
                  <p className="text-2xl font-bold text-white">3</p>
                </div>
                <FileText className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Active Contracts</p>
                  <p className="text-2xl font-bold text-white">2</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Monthly Earnings</p>
                  <p className="text-2xl font-bold text-white">$4,200</p>
                </div>
                <DollarSign className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Completion Rate</p>
                  <p className="text-2xl font-bold text-white">95%</p>
                </div>
                <Trophy className="w-8 h-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Dark Navigation Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <div className="bg-gradient-to-b from-black to-gray-950 shadow-2xl border border-gray-800">
            <div className="bg-gradient-to-r from-gray-900/80 via-purple-900/20 to-gray-900/80 backdrop-blur-xl">
              <TabsList className="grid w-full grid-cols-4 bg-transparent border-0 h-20 p-0">
                <TabsTrigger 
                  value="pending" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-cyan-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-cyan-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-cyan-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Pending</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-white data-[state=active]:from-cyan-400 data-[state=active]:to-blue-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {activeOffers.length}
                  </Badge>
                  {selectedTab === 'pending' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="active" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-lime-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-lime-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-lime-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Active</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-lime-500 to-green-500 text-white data-[state=active]:from-lime-400 data-[state=active]:to-green-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {activeContracts.length}
                  </Badge>
                  {selectedTab === 'active' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-lime-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="past" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-slate-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-slate-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-slate-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">Past</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-slate-500 to-gray-500 text-white data-[state=active]:from-slate-400 data-[state=active]:to-gray-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {pastContracts.length}
                  </Badge>
                  {selectedTab === 'past' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-slate-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
                
                <TabsTrigger 
                  value="all" 
                  className="h-full flex items-center justify-between px-6 relative group border-b-4 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-gradient-to-b data-[state=active]:from-violet-900/20 data-[state=active]:to-black data-[state=active]:shadow-inner hover:bg-violet-900/10 transition-all duration-300"
                >
                  <span className="text-base font-semibold text-gray-500 data-[state=active]:text-white group-hover:text-gray-300">All History</span>
                  <Badge className="ml-3 h-8 w-8 rounded-full p-0 flex items-center justify-center bg-gradient-to-r from-violet-500 to-purple-500 text-white data-[state=active]:from-violet-400 data-[state=active]:to-purple-400 data-[state=active]:shadow-lg border-0 text-xs font-bold group-hover:scale-110 transition-transform">
                    {allOffers.length}
                  </Badge>
                  {selectedTab === 'all' && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-violet-400 to-transparent opacity-50" />
                  )}
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Filters */}
          <Card className="bg-black border border-white/20 mt-6">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                  <Input 
                    placeholder="Search by title, sender, or type..." 
                    className="bg-black/20 border-white/20 text-white pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="bg-black/20 border border-white/20 text-white px-3 py-2"
                  >
                    <option value="all" className="bg-black text-white">All Types</option>
                    <option value="esports-team" className="bg-black text-white">Esports Team</option>
                    <option value="sponsorship" className="bg-black text-white">Sponsorship</option>
                    <option value="partnership" className="bg-black text-white">Partnership</option>
                  </select>
                  <select
                    value={selectedSender}
                    onChange={(e) => setSelectedSender(e.target.value)}
                    className="bg-black/20 border border-white/20 text-white px-3 py-2"
                  >
                    <option value="all" className="bg-black text-white">All Senders</option>
                    <option value="team-liquid" className="bg-black text-white">Team Liquid</option>
                    <option value="logitech" className="bg-black text-white">Logitech Gaming</option>
                    <option value="gt-network" className="bg-black text-white">GT Network</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          <TabsContent value="pending" className="space-y-6">
            <div className="space-y-4">
              {activeOffers.map((offer: any) => (
                <Card key={offer.id} className="bg-black border border-white/20 hover:border-white/30 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-16 h-16 border border-white/20 flex items-center justify-center">
                          <img src={offer.senderLogo} alt={offer.sender} className="w-12 h-12 object-contain" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-white">{offer.title}</h3>
                            <Badge className={getStatusColor(offer.status)}>
                              {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                            </Badge>
                            <Badge className={getPriorityColor(offer.priority)}>
                              {offer.priority}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                            <div>
                              <span className="text-white/60 text-sm">From:</span>
                              <p className="text-white font-medium">{offer.sender}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-sm">Type:</span>
                              <p className="text-white">{offer.type}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-sm">Terms:</span>
                              <p className="text-white">{offer.proposedTerms}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-sm">Deadline:</span>
                              <p className="text-white">{new Date(offer.deadline).toLocaleDateString()}</p>
                            </div>
                          </div>

                          <p className="text-white/80 mb-4">{offer.description}</p>

                          {/* Quick Goals Preview */}
                          <div className="mb-4">
                            <h4 className="text-white font-medium mb-2">Key Requirements:</h4>
                            <div className="flex flex-wrap gap-2">
                              {offer.proposedGoals.slice(0, 3).map((goal: any, index: number) => (
                                <Badge key={index} className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                  {goal.name}: {goal.target} {goal.unit}
                                </Badge>
                              ))}
                              {offer.proposedGoals.length > 3 && (
                                <Badge className="bg-white/10 text-white/60 border-white/20">
                                  +{offer.proposedGoals.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button 
                          size="sm" 
                          className="btn-primary"
                          onClick={() => openOfferDetails(offer)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            className="bg-green-500 hover:bg-green-600 text-white"
                            onClick={() => handleAcceptOffer(offer)}
                          >
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            Accept
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-red-500 hover:bg-red-600 text-white"
                            onClick={() => handleRejectOffer(offer)}
                          >
                            <ThumbsDown className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="bg-black/50 border-white/20 text-white"
                          onClick={() => handleCounterOffer(offer)}
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Counter-Offer
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <div className="space-y-4">
              {activeContracts.map((contract) => (
                <Card key={contract.id} className="bg-black border border-white/20">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">{contract.title}</h3>
                          <Badge className={getStatusColor(contract.status)}>
                            {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <span className="text-white/60 text-sm">Party:</span>
                            <p className="text-white font-medium">{contract.party}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Monthly Value:</span>
                            <p className="text-white">${contract.monthlyValue.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Progress:</span>
                            <p className="text-white">{contract.progress}%</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Next Milestone:</span>
                            <p className="text-white">{contract.nextMilestone}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white/80 text-sm">Contract Progress</span>
                            <span className="text-white font-medium">{contract.progress}%</span>
                          </div>
                          <div className="w-full bg-white/10 h-3">
                            <div 
                              className="h-3 bg-blue-500 transition-all"
                              style={{ width: `${contract.progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-white/60">
                          <span>Start: {new Date(contract.startDate).toLocaleDateString()}</span>
                          <span>End: {new Date(contract.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <Eye className="w-4 h-4 mr-2" />
                          View Contract
                        </Button>
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </Button>
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Contact
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            <div className="space-y-4">
              {pastContracts.map((contract) => (
                <Card key={contract.id} className="bg-black border border-white/20">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">{contract.title}</h3>
                          <Badge className={getStatusColor(contract.status)}>
                            {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <span className="text-white/60 text-sm">Party:</span>
                            <p className="text-white font-medium">{contract.party}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Total Value:</span>
                            <p className="text-white">${contract.totalValue.toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Completion:</span>
                            <p className="text-white">{contract.completionRate}%</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Final Rating:</span>
                            <p className="text-white">{contract.finalRating || contract.terminationReason}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-white/60">
                          <span>Duration: {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-6">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-4">Complete Offers History</h3>
              <p className="text-white/60">All offers received including rejected, expired, and withdrawn offers</p>
            </div>

            <div className="space-y-4">
              {allOffers.map((offer: any) => (
                <Card key={offer.id} className="bg-black border border-white/20 hover:border-white/30 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-16 h-16 border border-white/20 flex items-center justify-center">
                          <img src={offer.senderLogo} alt={offer.sender} className="w-12 h-12 object-contain" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-white">{offer.title}</h3>
                            <Badge className={getStatusColor(offer.status)}>
                              {getStatusIcon(offer.status)}
                              {offer.status.charAt(0).toUpperCase() + offer.status.slice(1)}
                            </Badge>
                            <Badge className={getOfferTypeColor(offer.type)}>
                              {offer.type}
                            </Badge>
                            {offer.status === "rejected" && offer.rejectionReason && (
                              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                                {offer.rejectionReason}
                              </Badge>
                            )}
                          </div>
                          
                          <p className="text-white/60 text-sm mb-3">{offer.description}</p>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                              <span className="text-white/60 text-xs">From</span>
                              <p className="text-white font-medium">{offer.sender}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-xs">Value</span>
                              <p className="text-white font-medium">${offer.value.toLocaleString()}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-xs">Date Received</span>
                              <p className="text-white">{new Date(offer.receivedDate).toLocaleDateString()}</p>
                            </div>
                            <div>
                              <span className="text-white/60 text-xs">Response Date</span>
                              <p className="text-white">{offer.responseDate ? new Date(offer.responseDate).toLocaleDateString() : '-'}</p>
                            </div>
                          </div>

                          {offer.notes && (
                            <div className="mt-3 p-3 bg-white/5 border border-white/10">
                              <p className="text-white/60 text-sm">{offer.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                        {offer.status === "pending" && (
                          <>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Accept
                            </Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Offer Details Modal */}
        <Modal open={showOfferModal} onOpenChange={setShowOfferModal}>
          <ModalContent size="xl">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-blue-400" />
                Contract Offer Details
              </ModalTitle>
              <ModalDescription>
                Review the complete offer details and terms
              </ModalDescription>
            </ModalHeader>
            
            {selectedOffer && (
              <ModalBody>
                {/* Offer Card */}
                <ModalCard color="blue" className="mb-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <img src={selectedOffer.senderLogo} alt={selectedOffer.sender} className="w-12 h-12 bg-gray-800" />
                      <div>
                        <h3 className="text-white font-semibold text-lg">{selectedOffer.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-gray-400">From:</span>
                          <span className="text-sm text-white">{selectedOffer.sender}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">New</Badge>
                      <Badge className={selectedOffer.priority === 'high' ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"}>
                        {selectedOffer.priority === 'high' ? 'High Priority' : 'Medium Priority'}
                      </Badge>
                    </div>
                  </div>
                </ModalCard>
                
                {/* Offer Details Grid */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <ModalCard>
                    <ModalInfoRow label="Contract Type" value={selectedOffer.type} />
                    <ModalDivider />
                    <ModalInfoRow label="Terms" value={`${selectedOffer.currency}${selectedOffer.baseCompensation.toLocaleString()}/year + bonuses`} />
                  </ModalCard>
                  
                  <ModalCard>
                    <ModalInfoRow label="Deadline" value={new Date(selectedOffer.deadline).toLocaleDateString()} />
                    <ModalDivider />
                    <ModalInfoRow label="Duration" value={selectedOffer.contractPeriod} />
                  </ModalCard>
                </div>
                
                {/* Description */}
                <ModalCard className="mb-6">
                  <h4 className="text-white font-semibold mb-2">Description</h4>
                  <p className="text-gray-300">{selectedOffer.description}</p>
                </ModalCard>
                
                {/* Key Requirements Section */}
                <ModalCard color="green" className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Key Requirements</h4>
                  <div className="space-y-2">
                    {selectedOffer.proposedGoals.map((goal: any, index: number) => (
                      <div key={index} className="flex items-center gap-2 p-3 bg-white/5 border border-white/10">
                        <Target className="w-4 h-4 text-green-400" />
                        <span className="text-white">{goal.name}:</span>
                        <span className="text-green-400 font-medium">{goal.target} {goal.unit}</span>
                      </div>
                    ))}
                  </div>
                </ModalCard>
                
                {/* Benefits & Clauses */}
                <div className="grid grid-cols-2 gap-6">
                  <ModalCard>
                    <h4 className="text-white font-semibold mb-3">Benefits</h4>
                    <ul className="space-y-2">
                      {selectedOffer.benefits.map((benefit: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />
                          <span className="text-gray-300 text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </ModalCard>
                  
                  <ModalCard>
                    <h4 className="text-white font-semibold mb-3">Important Clauses</h4>
                    <ul className="space-y-2">
                      {selectedOffer.clauses.map((clause: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <Shield className="w-4 h-4 text-yellow-400 mt-0.5" />
                          <span className="text-gray-300 text-sm">{clause}</span>
                        </li>
                      ))}
                    </ul>
                  </ModalCard>
                </div>
              </ModalBody>
            )}
            
            {selectedOffer && (
              <ModalFooter>
                <Button 
                  variant="outline" 
                  className="glass"
                  onClick={() => setShowOfferModal(false)}
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => {
                    setShowOfferModal(false);
                    // Navigate to full contract view
                    window.location.href = `/member/contracts/${selectedOffer.id}`;
                  }}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Full Details
                </Button>
                <Button 
                  className="bg-green-600 hover:bg-green-700 text-white"
                  onClick={() => handleAcceptOffer(selectedOffer)}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Accept Offer
                </Button>
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => handleRejectOffer(selectedOffer)}
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
                <Button 
                  variant="outline" 
                  className="glass"
                  onClick={() => handleCounterOffer(selectedOffer)}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Counter-Offer
                </Button>
              </ModalFooter>
            )}
          </ModalContent>
        </Modal>

        {/* Reject Offer Modal */}
        <Modal open={showRejectModal} onOpenChange={setShowRejectModal}>
          <ModalContent size="md">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <XCircle className="w-6 h-6 text-red-400" />
                Reject Offer
              </ModalTitle>
              <ModalDescription>
                Please provide a reason for rejecting this offer
              </ModalDescription>
            </ModalHeader>
            <ModalBody>
            

              
              <ModalCard color="red">
                <div className="space-y-4">
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Reason for Rejection
                    </label>
                    <select className="w-full bg-white/5 border border-white/20 text-white px-3 py-2">
                      <option value="compensation" className="bg-gray-900 text-white">Compensation too low</option>
                      <option value="goals" className="bg-gray-900 text-white">Goals unrealistic</option>
                      <option value="terms" className="bg-gray-900 text-white">Terms unfavorable</option>
                      <option value="timing" className="bg-gray-900 text-white">Poor timing</option>
                      <option value="other" className="bg-gray-900 text-white">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Comments (Optional)
                    </label>
                    <Textarea
                      placeholder="Provide additional feedback..."
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                      rows={4}
                    />
                  </div>
                </div>
              </ModalCard>
            </ModalBody>
            
            <ModalFooter>
              <Button 
                variant="outline" 
                className="glass"
                onClick={() => setShowRejectModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="bg-red-600 hover:bg-red-700 text-white" 
                onClick={() => {
                  setShowRejectModal(false);
                  toast({
                    title: "Offer Rejected",
                    description: "You have rejected the contract offer.",
                  });
                }}
              >
                <XCircle className="w-4 h-4 mr-2" />
                Confirm Rejection
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Counter Offer Modal */}
        <Modal open={showCounterOfferModal} onOpenChange={setShowCounterOfferModal}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <Edit className="w-6 h-6 text-blue-400" />
                Submit Counter-Offer
              </ModalTitle>
              <ModalDescription>
                Propose changes to the original offer terms
              </ModalDescription>
            </ModalHeader>
            <ModalBody>
            
              {/* Compensation Details */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <ModalCard>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Proposed Compensation
                    </label>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                </ModalCard>
                
                <ModalCard>
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Contract Period
                    </label>
                    <Input
                      placeholder="e.g., 2 years"
                      className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                </ModalCard>
              </div>
              
              {/* Proposed Changes */}
              <ModalCard color="blue" className="mb-6">
                <label className="block text-white font-semibold mb-3">
                  Proposed Changes to Goals/Deliverables
                </label>
                <Textarea
                  placeholder="Describe your proposed changes to the goals and deliverables..."
                  className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                  rows={5}
                />
              </ModalCard>
              
              {/* Comments */}
              <ModalCard className="mb-6">
                <label className="block text-white font-semibold mb-3">
                  Comments to Sender
                </label>
                <Textarea
                  placeholder="Explain your counter-offer reasoning..."
                  className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                  rows={4}
                />
              </ModalCard>
            </ModalBody>
            
            <ModalFooter>
              <Button 
                variant="outline" 
                className="glass"
                onClick={() => setShowCounterOfferModal(false)}
              >
                Cancel
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  setShowCounterOfferModal(false);
                  toast({
                    title: "Counter-Offer Submitted",
                    description: "Your counter-offer has been sent to the organization.",
                  });
                }}
              >
                <Send className="w-4 h-4 mr-2" />
                Submit Counter-Offer
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </div>
    </MemberLayout>
  );
}