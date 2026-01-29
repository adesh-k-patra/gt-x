import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Bell,
  Filter,
  Search,
  ExternalLink,
  Calendar,
  User,
  Building,
  Target,
  DollarSign,
  Users,
  Settings,
  AlertTriangle,
  CheckCircle,
  Info,
  Eye,
  MessageSquare,
  Clock,
  ArrowRight,
  Trash2,
  Mail as MarkAsUnread,
  CheckCircle as MarkAsRead
} from "lucide-react";
import { Link } from "wouter";

export default function NotificationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);

  // Sample notification data with routing information
  const notifications = [
    {
      id: "1",
      title: "Goal Proof Submitted for Review",
      message: "ProGamer_Alex has submitted proof for 'Win 10 Ranked Matches' goal. Verification required.",
      type: "goal",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/admin/goals",
      relatedId: 1,
      createdAt: "2025-06-29T14:30:00Z",
      metadata: {
        memberName: "ProGamer_Alex",
        goalTitle: "Win 10 Ranked Matches",
        proofType: "Screenshot + Match History",
        actionButtons: ["Review Proof", "Approve", "Reject"]
      }
    },
    {
      id: "2",
      title: "New Contract Request from Brand",
      message: "Red Bull Gaming has submitted a sponsorship contract request for your team.",
      type: "contract",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/admin/contracts",
      relatedId: 2,
      createdAt: "2025-06-29T13:45:00Z",
      metadata: {
        brandName: "Red Bull Gaming",
        contractType: "Sponsorship",
        value: "$75,000",
        duration: "12 months",
        actionButtons: ["View Contract", "Negotiate", "Accept", "Decline"]
      }
    },
    {
      id: "3",
      title: "Documents Uploaded by Brand",
      message: "Nike Esports has uploaded sponsorship guidelines and brand assets for your team.",
      type: "document",
      category: "info",
      priority: "medium",
      isRead: false,
      routeTo: "/admin/sponsorships",
      relatedId: 3,
      createdAt: "2025-06-29T12:15:00Z",
      metadata: {
        brandName: "Nike Esports",
        documentCount: 5,
        documentTypes: ["Brand Guidelines", "Logo Pack", "Contract Addendum"],
        sharedWith: ["ProGamer_Alex", "ShadowStrike"]
      }
    },
    {
      id: "4",
      title: "Goal Proof Submitted - Content Creation",
      message: "ShadowStrike submitted proof for 'Create 20 YouTube Videos' milestone.",
      type: "goal",
      category: "action_required",
      priority: "medium",
      isRead: false,
      routeTo: "/admin/goals",
      relatedId: 4,
      createdAt: "2025-06-29T11:30:00Z",
      metadata: {
        memberName: "ShadowStrike",
        goalTitle: "Create 20 YouTube Videos",
        proofType: "YouTube Analytics + Links",
        currentProgress: "20/20 completed"
      }
    },
    {
      id: "5",
      title: "Contract Offer Received",
      message: "ProGaming Corp has sent you a contract offer for $50,000 annually.",
      type: "contract",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/admin/contracts",
      relatedId: 5,
      createdAt: "2025-06-29T10:30:00Z",
      metadata: {
        senderName: "ProGaming Corp",
        amount: "$50,000",
        actionButtons: ["Review", "Accept", "Decline"]
      }
    },
    {
      id: "6",
      title: "Multiple Goal Proofs Pending",
      message: "3 goal proof submissions are awaiting your verification in the queue.",
      type: "goal",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/admin/goals",
      relatedId: null,
      createdAt: "2025-06-29T09:00:00Z",
      metadata: {
        submissionCount: 3,
        members: ["PhoenixRise", "ThunderBolt", "NightHawk"],
        urgentCount: 1
      }
    },
    {
      id: "7",
      title: "Brand Document Shared",
      message: "Logitech G has shared performance tracking spreadsheet with your analytics team.",
      type: "document",
      category: "info",
      priority: "low",
      isRead: false,
      routeTo: "/admin/sponsorships",
      relatedId: 6,
      createdAt: "2025-06-28T16:45:00Z",
      metadata: {
        brandName: "Logitech G",
        documentName: "Q2 Performance Metrics.xlsx",
        sharedWith: ["Analytics Team"],
        accessLevel: "View Only"
      }
    },
    {
      id: "8",
      title: "Sponsorship Milestone Completed",
      message: "Team member John has completed the 'Stream 20 hours' milestone for Nike sponsorship.",
      type: "sponsorship",
      category: "success",
      priority: "medium",
      isRead: false,
      routeTo: "/admin/sponsorship-details/1",
      relatedId: 7,
      createdAt: "2025-06-28T09:15:00Z",
      metadata: {
        memberName: "John Doe",
        sponsorName: "Nike",
        milestone: "Stream 20 hours"
      }
    },
    {
      id: "9",
      title: "Contract Amendment Request",
      message: "GameTime Esports has requested an amendment to the existing contract terms.",
      type: "contract",
      category: "warning",
      priority: "high",
      isRead: false,
      routeTo: "/admin/contract-details/2",
      relatedId: 8,
      createdAt: "2025-06-27T16:20:00Z",
      metadata: {
        organizationName: "GameTime Esports",
        amendmentType: "Payment Terms"
      }
    },
    {
      id: "10",
      title: "Payment Processing Complete",
      message: "Monthly payroll for $12,500 has been successfully processed for 5 team members.",
      type: "payment",
      category: "success",
      priority: "low",
      isRead: true,
      routeTo: "/admin/payroll",
      relatedId: 9,
      createdAt: "2025-06-27T08:00:00Z",
      metadata: {
        amount: "$12,500",
        memberCount: 5
      }
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "success": return <CheckCircle className="h-4 w-4 text-green-400" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
      case "error": return <AlertTriangle className="h-4 w-4 text-red-400" />;
      case "action_required": return <Clock className="h-4 w-4 text-blue-400" />;
      default: return <Info className="h-4 w-4 text-gray-400" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      urgent: "bg-red-500/20 text-red-400 border-red-500/30",
      high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      medium: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      low: "bg-gray-500/20 text-gray-400 border-gray-500/30"
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "contract": return <Building className="h-4 w-4" />;
      case "sponsorship": return <Target className="h-4 w-4" />;
      case "goal": return <Target className="h-4 w-4" />;
      case "payment": return <DollarSign className="h-4 w-4" />;
      case "team": return <Users className="h-4 w-4" />;
      case "system": return <Settings className="h-4 w-4" />;
      case "invite": return <User className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || notification.type === filterType;
    const matchesCategory = filterCategory === "all" || notification.category === filterCategory;
    const matchesStatus = filterStatus === "all" || 
                         (filterStatus === "read" && notification.isRead) ||
                         (filterStatus === "unread" && !notification.isRead);
    
    return matchesSearch && matchesType && matchesCategory && matchesStatus;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const actionRequiredCount = notifications.filter(n => n.category === "action_required" && !n.isRead).length;

  const handleNotificationClick = (notification: any) => {
    if (notification.routeTo) {
      window.location.href = notification.routeTo;
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">Notifications</h1>
            <p className="text-gray-400 mt-2">
              Stay updated with all platform activities and important alerts
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge className={`${getPriorityBadge("urgent")} px-3 py-1`}>
              {actionRequiredCount} Action Required
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 px-3 py-1">
              {unreadCount} Unread
            </Badge>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Notifications</p>
                  <p className="text-2xl font-bold text-white">{notifications.length}</p>
                </div>
                <Bell className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Unread</p>
                  <p className="text-2xl font-bold text-white">{unreadCount}</p>
                </div>
                <MarkAsUnread className="h-8 w-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Action Required</p>
                  <p className="text-2xl font-bold text-white">{actionRequiredCount}</p>
                </div>
                <Clock className="h-8 w-8 text-red-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-glass">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">High Priority</p>
                  <p className="text-2xl font-bold text-white">
                    {notifications.filter(n => n.priority === "high" || n.priority === "urgent").length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-yellow-400" />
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
                    placeholder="Search notifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 glass border-glass text-white placeholder-gray-400"
                  />
                </div>
              </div>
              
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-[150px] glass border-glass text-white">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="contract">Contracts</SelectItem>
                  <SelectItem value="sponsorship">Sponsorships</SelectItem>
                  <SelectItem value="goal">Goals</SelectItem>
                  <SelectItem value="payment">Payments</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                  <SelectItem value="invite">Invites</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[150px] glass border-glass text-white">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                  <SelectItem value="action_required">Action Required</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[150px] glass border-glass text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="glass-dropdown">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="unread">Unread</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Notifications List */}
        <Card className="glass-card border-glass">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span>Recent Notifications</span>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="glass border-glass text-white hover:bg-white/5">
                  <MarkAsRead className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
                <Button variant="outline" size="sm" className="glass border-glass text-white hover:bg-white/5">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No notifications match your current filters</p>
                </div>
              ) : (
                filteredNotifications.map((notification, index) => (
                  <div
                    key={notification.id}
                    className={`
                      p-6 border-b border-glass/30 hover:bg-white/5 transition-colors cursor-pointer
                      ${!notification.isRead ? 'bg-blue-500/5 border-l-4 border-l-blue-500' : ''}
                      ${index === filteredNotifications.length - 1 ? 'border-b-0' : ''}
                    `}
                    onClick={() => handleNotificationClick(notification)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`
                        p-2 rounded-lg border
                        ${notification.isRead ? 'bg-gray-500/20 border-gray-500/30' : 'bg-blue-500/20 border-blue-500/30'}
                      `}>
                        {getTypeIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <h3 className={`
                              text-lg font-semibold
                              ${notification.isRead ? 'text-gray-300' : 'text-white'}
                            `}>
                              {notification.title}
                            </h3>
                            {getCategoryIcon(notification.category)}
                            <Badge className={`${getPriorityBadge(notification.priority)} text-xs`}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-400">
                              {formatTimeAgo(notification.createdAt)}
                            </span>
                            <ArrowRight className="h-4 w-4 text-gray-400" />
                          </div>
                        </div>
                        
                        <p className={`
                          mb-3
                          ${notification.isRead ? 'text-gray-400' : 'text-gray-300'}
                        `}>
                          {notification.message}
                        </p>

                        {notification.metadata && (
                          <div className="flex items-center space-x-4 text-sm">
                            {notification.metadata.senderName && (
                              <span className="text-blue-400">
                                From: {notification.metadata.senderName}
                              </span>
                            )}
                            {notification.metadata.amount && (
                              <span className="text-green-400">
                                Amount: {notification.metadata.amount}
                              </span>
                            )}
                            {notification.metadata.memberName && (
                              <span className="text-purple-400">
                                Member: {notification.metadata.memberName}
                              </span>
                            )}
                            {notification.metadata.submissionCount && (
                              <span className="text-orange-400">
                                {notification.metadata.submissionCount} Submissions
                              </span>
                            )}
                          </div>
                        )}

                        {notification.metadata?.actionButtons && (
                          <div className="flex items-center space-x-2 mt-3">
                            {notification.metadata.actionButtons.map((action: string, idx: number) => (
                              <Button
                                key={idx}
                                size="sm"
                                variant={action === "Accept" ? "default" : "outline"}
                                className={
                                  action === "Accept" 
                                    ? "bg-green-600 hover:bg-green-700 text-white" 
                                    : action === "Decline"
                                    ? "border-red-500/30 text-red-400 hover:bg-red-500/10"
                                    : "glass border-glass text-white hover:bg-white/5"
                                }
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Handle action
                                }}
                              >
                                {action}
                              </Button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}