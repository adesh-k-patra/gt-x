import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { 
  UserPlus,
  Building,
  FileText,
  Award,
  Calendar,
  Clock,
  Users,
  Mail,
  Phone,
  Globe,
  Shield,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  Eye,
  DollarSign,
  Target,
  Link as LinkIcon
} from "lucide-react";

export default function MemberRequestsPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("pending");
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);

  // Sample requests/invitations for members
  const [requests, setRequests] = useState([
    {
      id: "1",
      title: "Contract Offer from ProGaming Corp",
      type: "contract",
      from: "ProGaming Corp",
      description: "Full-time Gaming Contract - $75,000/year with performance bonuses",
      status: "pending",
      createdAt: "2025-06-27T10:00:00Z",
      expiresAt: "2025-07-04T10:00:00Z",
      metadata: {
        contractType: "Full-time",
        salary: "$75,000/year",
        duration: "2 years",
        startDate: "2025-07-01",
        permissions: ["streaming", "tournament", "sponsorship"],
        benefits: ["health insurance", "equipment sponsorship", "travel coverage"],
        contactEmail: "hr@progamingcorp.com",
        contactPhone: "+1 555-1234"
      }
    },
    {
      id: "2",
      title: "Sponsorship Invitation from Nike",
      type: "sponsorship",
      from: "Nike Gaming Division",
      description: "Brand ambassador sponsorship with social media requirements",
      status: "pending",
      createdAt: "2025-06-26T15:30:00Z",
      expiresAt: "2025-07-03T15:30:00Z",
      metadata: {
        sponsorshipType: "Brand Ambassador",
        compensation: "$50,000/year",
        requirements: ["20 posts/month", "event appearances", "exclusive gear usage"],
        duration: "1 year",
        contactEmail: "gaming@nike.com"
      }
    },
    {
      id: "3",
      title: "Team Invitation from Chaos Gaming",
      type: "team",
      from: "Chaos Gaming",
      description: "Join our competitive roster as main support player",
      status: "accepted",
      createdAt: "2025-06-25T09:00:00Z",
      acceptedAt: "2025-06-26T14:00:00Z",
      metadata: {
        role: "Support Player",
        teamSize: "6 players",
        tournaments: ["VCT Champions", "Masters Events"],
        practiceSchedule: "Mon-Fri 4PM-9PM EST"
      }
    },
    {
      id: "4",
      title: "Collaboration Request from TechGuru",
      type: "collaboration",
      from: "TechGuru Streaming",
      description: "Co-streaming partnership for upcoming tournament coverage",
      status: "declined",
      createdAt: "2025-06-24T12:00:00Z",
      declinedAt: "2025-06-25T10:00:00Z",
      metadata: {
        eventName: "Summer Championship 2025",
        dates: "July 15-20, 2025",
        revenue: "50/50 split",
        platform: "Twitch & YouTube"
      }
    },
    {
      id: "5",
      title: "Tournament Invitation - Elite Series",
      type: "tournament",
      from: "Elite Gaming League",
      description: "Invitation to participate in Elite Series Season 3",
      status: "pending",
      createdAt: "2025-06-27T08:00:00Z",
      expiresAt: "2025-06-30T23:59:00Z",
      metadata: {
        prizePool: "$100,000",
        format: "Double Elimination",
        dates: "August 1-15, 2025",
        location: "Los Angeles, CA",
        travelCovered: true
      }
    }
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>;
      case "accepted":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Accepted</Badge>;
      case "declined":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Declined</Badge>;
      case "expired":
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">Expired</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "contract": return <FileText className="h-5 w-5" />;
      case "sponsorship": return <Award className="h-5 w-5" />;
      case "team": return <Users className="h-5 w-5" />;
      case "collaboration": return <LinkIcon className="h-5 w-5" />;
      case "tournament": return <Target className="h-5 w-5" />;
      default: return <UserPlus className="h-5 w-5" />;
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || request.type === filterType;
    const matchesStatus = filterStatus === "all" || request.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const getDaysUntilExpiry = (expiresAt: string) => {
    const now = new Date();
    const expiry = new Date(expiresAt);
    const diffInDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffInDays;
  };

  const handleAccept = (request: any) => {
    toast({
      title: "Request Accepted",
      description: `You have accepted the ${request.type} request from ${request.from}.`
    });
    // Update the request status locally
    setRequests(prevRequests => 
      prevRequests.map(r => 
        r.id === request.id ? { ...r, status: 'accepted' } : r
      )
    );
  };

  const handleDecline = (request: any) => {
    toast({
      title: "Request Declined",
      description: `You have declined the ${request.type} request from ${request.from}.`
    });
    // Update the request status locally
    setRequests(prevRequests => 
      prevRequests.map(r => 
        r.id === request.id ? { ...r, status: 'declined' } : r
      )
    );
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">My Requests</h1>
            <p className="text-gray-400 mt-2">
              Manage invitations and collaboration requests
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-white">
                    {requests.filter(r => r.status === "pending").length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Accepted</p>
                  <p className="text-2xl font-bold text-white">
                    {requests.filter(r => r.status === "accepted").length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Declined</p>
                  <p className="text-2xl font-bold text-white">
                    {requests.filter(r => r.status === "declined").length}
                  </p>
                </div>
                <XCircle className="h-8 w-8 text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total</p>
                  <p className="text-2xl font-bold text-white">{requests.length}</p>
                </div>
                <UserPlus className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="glass-card border-glass">
          <CardContent className="p-6">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 glass border-glass text-white placeholder-gray-400"
                  />
                </div>
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[180px] glass border-glass text-white">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="contract">Contracts</SelectItem>
                  <SelectItem value="sponsorship">Sponsorships</SelectItem>
                  <SelectItem value="team">Team Invites</SelectItem>
                  <SelectItem value="collaboration">Collaborations</SelectItem>
                  <SelectItem value="tournament">Tournaments</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[150px] glass border-glass text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="declined">Declined</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Requests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRequests.map((request) => (
            <Card key={request.id} className="glass-card border-glass hover:bg-white/5 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-500/30">
                      {getTypeIcon(request.type)}
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">{request.title}</CardTitle>
                      <CardDescription className="text-gray-400 mt-1">
                        From: {request.from}
                      </CardDescription>
                    </div>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300">{request.description}</p>
                
                {request.metadata && (
                  <div className="space-y-2 text-sm">
                    {request.metadata.salary && (
                      <div className="flex items-center space-x-2 text-green-400">
                        <DollarSign className="h-4 w-4" />
                        <span>{request.metadata.salary}</span>
                      </div>
                    )}
                    {request.metadata.compensation && (
                      <div className="flex items-center space-x-2 text-green-400">
                        <DollarSign className="h-4 w-4" />
                        <span>{request.metadata.compensation}</span>
                      </div>
                    )}
                    {request.metadata.prizePool && (
                      <div className="flex items-center space-x-2 text-green-400">
                        <DollarSign className="h-4 w-4" />
                        <span>Prize Pool: {request.metadata.prizePool}</span>
                      </div>
                    )}
                    {request.metadata.duration && (
                      <div className="flex items-center space-x-2 text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>{request.metadata.duration}</span>
                      </div>
                    )}
                  </div>
                )}

                {request.status === "pending" && request.expiresAt && (
                  <div className="flex items-center space-x-2 text-yellow-400 text-sm">
                    <AlertCircle className="h-4 w-4" />
                    <span>Expires in {getDaysUntilExpiry(request.expiresAt)} days</span>
                  </div>
                )}

                <div className="flex items-center space-x-3 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="glass border-glass text-white hover:bg-white/5"
                    onClick={() => {
                      setSelectedRequest(request);
                      setViewModalOpen(true);
                    }}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  
                  {request.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => handleAccept(request)}
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDecline(request)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Decline
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Details Modal */}
        <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
          <DialogContent className="glass-modal max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-white">Request Details</DialogTitle>
              <DialogDescription className="text-gray-400">
                Complete information about this request
              </DialogDescription>
            </DialogHeader>
            
            {selectedRequest && (
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/30">
                      {getTypeIcon(selectedRequest.type)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{selectedRequest.title}</h3>
                      <p className="text-gray-400">From: {selectedRequest.from}</p>
                    </div>
                  </div>
                  {getStatusBadge(selectedRequest.status)}
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Description</h4>
                    <p className="text-white">{selectedRequest.description}</p>
                  </div>

                  {selectedRequest.metadata && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-400 mb-2">Details</h4>
                      <div className="space-y-2">
                        {Object.entries(selectedRequest.metadata).map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between">
                            <span className="text-gray-400 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}:
                            </span>
                            <span className="text-white">
                              {Array.isArray(value) ? value.join(", ") : String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-medium text-gray-400 mb-2">Timeline</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Created:</span>
                        <span className="text-white">
                          {new Date(selectedRequest.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {selectedRequest.expiresAt && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Expires:</span>
                          <span className="text-yellow-400">
                            {new Date(selectedRequest.expiresAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {selectedRequest.acceptedAt && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Accepted:</span>
                          <span className="text-green-400">
                            {new Date(selectedRequest.acceptedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {selectedRequest.declinedAt && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Declined:</span>
                          <span className="text-red-400">
                            {new Date(selectedRequest.declinedAt).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {selectedRequest.status === "pending" && (
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-glass">
                    <Button
                      variant="outline"
                      className="glass border-glass text-white hover:bg-white/5"
                      onClick={() => setViewModalOpen(false)}
                    >
                      Close
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => {
                        handleAccept(selectedRequest);
                        setViewModalOpen(false);
                      }}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept Request
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        handleDecline(selectedRequest);
                        setViewModalOpen(false);
                      }}
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Decline
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MemberLayout>
  );
}