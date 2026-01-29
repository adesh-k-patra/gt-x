import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Mail,
  UserPlus,
  Building,
  Target,
  Handshake,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Send,
  Users,
  FileText,
  ExternalLink,
  ArrowRight,
  Plus,
  Search,
  Filter,
  User,
  DollarSign,
  MessageSquare,
  AlertCircle
} from "lucide-react";
import { Link } from "wouter";

export default function InvitesPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isCreateInviteOpen, setIsCreateInviteOpen] = useState(false);
  const [selectedInvite, setSelectedInvite] = useState<any>(null);
  const [isViewInviteOpen, setIsViewInviteOpen] = useState(false);

  // Sample invites data with comprehensive activity information
  const invites = [
    {
      id: "1",
      fromOrganization: "ProGaming Corp",
      fromUser: "Sarah Johnson",
      fromUserRole: "Talent Manager",
      title: "Team Member Invitation - Main Roster",
      description: "Join our main Valorant roster with a competitive salary and tournament opportunities.",
      inviteType: "team_member",
      status: "pending",
      relatedType: "contract",
      relatedId: 1,
      permissions: ["player_access", "tournament_participation", "team_meetings"],
      metadata: {
        position: "Duelist",
        salary: "$75,000/year",
        tournamentBonus: "20% of winnings",
        contractLength: "2 years",
        startDate: "2025-07-01"
      },
      expiresAt: "2025-07-15T23:59:59Z",
      createdAt: "2025-06-27T10:00:00Z",
      urgency: "high"
    },
    {
      id: "2", 
      fromOrganization: "Nike Gaming",
      fromUser: "Michael Chen",
      fromUserRole: "Brand Partnership Manager",
      title: "Sponsorship Partnership Opportunity",
      description: "Exclusive sponsorship deal featuring our latest gaming peripherals line with content creation requirements.",
      inviteType: "sponsorship",
      status: "pending",
      relatedType: "sponsorship",
      relatedId: 2,
      permissions: ["brand_representation", "content_creation", "product_testing"],
      metadata: {
        brandValue: "$50,000",
        duration: "12 months",
        deliverables: "Weekly content, Tournament appearances",
        products: "Gaming headset, Keyboard, Mouse",
        socialMedia: "Required weekly posts"
      },
      expiresAt: "2025-07-10T23:59:59Z",
      createdAt: "2025-06-26T14:30:00Z",
      urgency: "medium"
    },
    {
      id: "3",
      fromOrganization: "GameTime Studios",
      fromUser: "Alex Rodriguez",
      fromUserRole: "Event Coordinator",
      title: "Tournament Collaboration Invite",
      description: "Collaborate on organizing the Summer Gaming Championship with shared responsibilities and revenue.",
      inviteType: "collaboration",
      status: "accepted",
      relatedType: "goal",
      relatedId: 3,
      permissions: ["event_planning", "sponsor_coordination", "marketing_approval"],
      metadata: {
        eventName: "Summer Gaming Championship",
        dates: "August 15-17, 2025",
        revenue_split: "60/40",
        responsibilities: "Marketing, Logistics, Sponsors",
        prize_pool: "$100,000"
      },
      expiresAt: "2025-08-01T23:59:59Z",
      respondedAt: "2025-06-26T16:45:00Z",
      createdAt: "2025-06-25T09:15:00Z",
      urgency: "low"
    },
    {
      id: "4",
      fromOrganization: "Elite Esports Agency",
      fromUser: "Jennifer Kim",
      fromUserRole: "Talent Agent",
      title: "Representation Agreement",
      description: "Professional representation for brand deals, tournament negotiations, and career development.",
      inviteType: "contract",
      status: "declined",
      relatedType: "contract",
      relatedId: 4,
      permissions: ["contract_negotiation", "brand_deals", "career_guidance"],
      metadata: {
        commission: "15% of deals",
        services: "Contract negotiation, Brand partnerships, Career planning",
        minimum_deal: "$10,000",
        exclusivity: "Full representation"
      },
      expiresAt: "2025-07-20T23:59:59Z",
      respondedAt: "2025-06-27T08:20:00Z",
      createdAt: "2025-06-24T11:00:00Z",
      urgency: "medium"
    },
    {
      id: "5",
      fromOrganization: "RedBull Gaming",
      fromUser: "Thomas Wilson",
      fromUserRole: "Athlete Marketing Manager",
      title: "Energy Drink Partnership",
      description: "Long-term partnership including event sponsorship, content creation, and exclusive product access.",
      inviteType: "sponsorship",
      status: "pending",
      relatedType: "sponsorship",
      relatedId: 5,
      permissions: ["brand_ambassador", "event_representation", "product_feedback"],
      metadata: {
        duration: "3 years",
        compensation: "$125,000 total",
        events: "All major tournaments",
        content: "Monthly videos, Social posts",
        products: "Unlimited energy drinks, Merchandise"
      },
      expiresAt: "2025-07-05T23:59:59Z",
      createdAt: "2025-06-23T16:20:00Z",
      urgency: "high"
    },
    {
      id: "6",
      fromOrganization: "StreamLabs",
      fromUser: "Emma Davis",
      fromUserRole: "Creator Relations",
      title: "Content Creator Program",
      description: "Join our exclusive creator program with early access to features and monetization tools.",
      inviteType: "collaboration",
      status: "expired",
      relatedType: "goal",
      relatedId: 6,
      permissions: ["beta_access", "creator_tools", "monetization_features"],
      metadata: {
        program: "Elite Creator Program",
        benefits: "Early features, Revenue share, Direct support",
        requirements: "1000+ followers, Regular streaming",
        revenue_share: "70/30 split"
      },
      expiresAt: "2025-06-26T23:59:59Z",
      createdAt: "2025-06-20T10:30:00Z",
      urgency: "low"
    }
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      accepted: "bg-green-500/20 text-green-400 border-green-500/30",
      declined: "bg-red-500/20 text-red-400 border-red-500/30",
      expired: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const getUrgencyBadge = (urgency: string) => {
    const styles = {
      high: "bg-red-500/20 text-red-400 border-red-500/30",
      medium: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      low: "bg-blue-500/20 text-blue-400 border-blue-500/30"
    };
    return styles[urgency as keyof typeof styles] || styles.medium;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "team_member": return <Users className="h-4 w-4" />;
      case "sponsorship": return <Target className="h-4 w-4" />;
      case "contract": return <FileText className="h-4 w-4" />;
      case "collaboration": return <Handshake className="h-4 w-4" />;
      default: return <Mail className="h-4 w-4" />;
    }
  };

  const filteredInvites = invites.filter(invite => {
    const matchesSearch = invite.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invite.fromOrganization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invite.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || invite.inviteType === filterType;
    const matchesStatus = filterStatus === "all" || invite.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const pendingCount = invites.filter(i => i.status === "pending").length;
  const urgentCount = invites.filter(i => i.urgency === "high" && i.status === "pending").length;

  const formatTimeRemaining = (expiresAt: string) => {
    const expiry = new Date(expiresAt);
    const now = new Date();
    const diffInHours = Math.floor((expiry.getTime() - now.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 0) return "Expired";
    if (diffInHours < 24) return `${diffInHours}h remaining`;
    return `${Math.floor(diffInHours / 24)}d remaining`;
  };

  const handleInviteAction = (inviteId: string, action: "accept" | "decline") => {
    apiRequest("POST", `/api/admin/invites/${inviteId}/${action}`, {}).then(() => {
      toast({
        title: action === "accept" ? "Invite Accepted" : "Invite Declined",
        description: action === "accept" 
          ? "You have successfully accepted the invitation." 
          : "You have declined the invitation.",
      });
      // Refresh invites list or remove from current list
      window.location.reload();
    }).catch(error => {
      toast({
        title: "Error",
        description: error.message || `Failed to ${action} invite`,
        variant: "destructive",
      });
    });
  };

  const handleViewInvite = (invite: any) => {
    setSelectedInvite(invite);
    setIsViewInviteOpen(true);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">Invitations</h1>
            <p className="text-gray-400 mt-2">
              Manage all activity invitations from organizations, brands, and collaborators
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className={`${getUrgencyBadge("high")} px-3 py-1`}>
              {urgentCount} Urgent
            </Badge>
            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 px-3 py-1">
              {pendingCount} Pending
            </Badge>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Invites</p>
                  <p className="text-2xl font-bold text-white">{invites.length}</p>
                </div>
                <Mail className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-white">{pendingCount}</p>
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
                    {invites.filter(i => i.status === "accepted").length}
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
                  <p className="text-sm text-gray-400">This Week</p>
                  <p className="text-2xl font-bold text-white">
                    {invites.filter(i => {
                      const created = new Date(i.createdAt);
                      const weekAgo = new Date();
                      weekAgo.setDate(weekAgo.getDate() - 7);
                      return created >= weekAgo;
                    }).length}
                  </p>
                </div>
                <UserPlus className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="glass-card border-glass">
          <CardContent className="p-6">
            <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search invitations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 glass border-glass text-white placeholder-gray-400"
                  />
                </div>
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[180px] glass border-glass text-white">
                  <SelectValue placeholder="Invite Type" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="team_member">Team Member</SelectItem>
                  <SelectItem value="sponsorship">Sponsorship</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="collaboration">Collaboration</SelectItem>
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

        {/* Invitations List */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white">Activity Invitations</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {filteredInvites.length === 0 ? (
                <div className="p-8 text-center">
                  <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No invitations match your current filters</p>
                </div>
              ) : (
                filteredInvites.map((invite, index) => (
                  <div
                    key={invite.id}
                    className={`
                      p-6 border-b border-glass/30 hover:bg-white/5 transition-colors
                      ${invite.urgency === "high" && invite.status === "pending" ? 'bg-red-500/5 border-l-4 border-l-red-500' : ''}
                      ${index === filteredInvites.length - 1 ? 'border-b-0' : ''}
                    `}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className={`
                          p-3 rounded-lg border
                          ${invite.status === "pending" ? 'bg-blue-500/20 border-blue-500/30' : 'bg-gray-500/20 border-gray-500/30'}
                        `}>
                          {getTypeIcon(invite.inviteType)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-white">
                              {invite.title}
                            </h3>
                            <Badge className={`${getStatusBadge(invite.status)} text-xs`}>
                              {invite.status}
                            </Badge>
                            <Badge className={`${getUrgencyBadge(invite.urgency)} text-xs`}>
                              {invite.urgency}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                            <span className="flex items-center">
                              <Building className="h-4 w-4 mr-1" />
                              {invite.fromOrganization}
                            </span>
                            <span className="flex items-center">
                              <User className="h-4 w-4 mr-1" />
                              {invite.fromUser} ({invite.fromUserRole})
                            </span>
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {formatTimeRemaining(invite.expiresAt)}
                            </span>
                          </div>
                          
                          <p className="text-gray-300 mb-4 leading-relaxed">
                            {invite.description}
                          </p>

                          {/* Key Details */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                            {invite.metadata.salary && (
                              <div className="text-green-400">
                                <span className="text-gray-400">Salary: </span>
                                {invite.metadata.salary}
                              </div>
                            )}
                            {invite.metadata.brandValue && (
                              <div className="text-green-400">
                                <span className="text-gray-400">Value: </span>
                                {invite.metadata.brandValue}
                              </div>
                            )}
                            {invite.metadata.duration && (
                              <div className="text-blue-400">
                                <span className="text-gray-400">Duration: </span>
                                {invite.metadata.duration}
                              </div>
                            )}
                            {invite.metadata.position && (
                              <div className="text-purple-400">
                                <span className="text-gray-400">Position: </span>
                                {invite.metadata.position}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleViewInvite(invite)}
                          className="glass border-glass text-white hover:bg-white/5"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                        
                        {invite.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleInviteAction(invite.id, "accept")}
                              className="bg-green-600 hover:bg-green-700 text-white"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Accept
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleInviteAction(invite.id, "decline")}
                              className="btn-decline"
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Decline
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* View Invite Details Dialog */}
        <Dialog open={isViewInviteOpen} onOpenChange={setIsViewInviteOpen}>
          <DialogContent className="glass-card border-glass max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-white flex items-center space-x-2">
                {selectedInvite && getTypeIcon(selectedInvite.inviteType)}
                <span>{selectedInvite?.title}</span>
              </DialogTitle>
            </DialogHeader>
            
            {selectedInvite && (
              <div className="space-y-6">
                {/* Organization & Sender Info */}
                <div className="flex items-center justify-between p-4 glass rounded-lg border border-glass">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/30">
                      <Building className="h-6 w-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {selectedInvite.fromOrganization}
                      </h3>
                      <p className="text-gray-400">
                        {selectedInvite.fromUser} • {selectedInvite.fromUserRole}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getStatusBadge(selectedInvite.status)}`}>
                      {selectedInvite.status}
                    </Badge>
                    <Badge className={`${getUrgencyBadge(selectedInvite.urgency)}`}>
                      {selectedInvite.urgency}
                    </Badge>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-white font-semibold mb-2">Description</h4>
                  <p className="text-gray-300 leading-relaxed">
                    {selectedInvite.description}
                  </p>
                </div>

                {/* Key Details */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Key Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(selectedInvite.metadata).map(([key, value]) => (
                      <div key={key} className="p-3 glass rounded-lg border border-glass">
                        <p className="text-sm text-gray-400 capitalize">
                          {key.replace(/_/g, ' ')}
                        </p>
                        <p className="text-white font-medium">{value as string}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Permissions */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Permissions & Access</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedInvite.permissions.map((permission: string, idx: number) => (
                      <Badge key={idx} className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {permission.replace(/_/g, ' ')}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Timeline</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-blue-400" />
                      <span className="text-gray-400">Sent:</span>
                      <span className="text-white">
                        {new Date(selectedInvite.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-4 w-4 text-yellow-400" />
                      <span className="text-gray-400">Expires:</span>
                      <span className="text-white">
                        {new Date(selectedInvite.expiresAt).toLocaleDateString()}
                      </span>
                    </div>
                    {selectedInvite.respondedAt && (
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span className="text-gray-400">Responded:</span>
                        <span className="text-white">
                          {new Date(selectedInvite.respondedAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                {selectedInvite.status === "pending" && (
                  <div className="flex items-center space-x-4 pt-4 border-t border-glass/30">
                    <Button
                      onClick={() => handleInviteAction(selectedInvite.id, "accept")}
                      className="bg-green-600 hover:bg-green-700 text-white flex-1"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept Invitation
                    </Button>
                    <Button
                      onClick={() => handleInviteAction(selectedInvite.id, "decline")}
                      className="btn-decline flex-1"
                    >
                      <XCircle className="h-4 w-4 mr-2" />
                      Decline Invitation
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}