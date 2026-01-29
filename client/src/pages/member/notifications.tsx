import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Bell,
  Filter,
  Search,
  Calendar,
  Building,
  Target,
  DollarSign,
  Users,
  AlertTriangle,
  CheckCircle,
  Info,
  Eye,
  Clock,
  ArrowRight,
  Trash2,
  Mail,
  CheckCircle as MarkAsRead,
  FileText,
  Award
} from "lucide-react";
import { Link } from "wouter";

export default function MemberNotificationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  // Sample member-specific notifications
  const notifications = [
    {
      id: "1",
      title: "Brand Documents Shared",
      message: "Nike Esports has shared brand guidelines and logo assets with you.",
      type: "document",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/member/my-sponsorships",
      relatedId: 1,
      createdAt: "2025-06-29T14:30:00Z",
      metadata: {
        brandName: "Nike Esports",
        documentCount: 3,
        documentTypes: ["Brand Guidelines PDF", "Logo Pack", "Social Media Templates"],
        action: "Review Documents"
      }
    },
    {
      id: "2",
      title: "Goal Proof Feedback",
      message: "Your goal proof submission for 'Win 10 Ranked Matches' has been approved!",
      type: "goal",
      category: "success",
      priority: "high",
      isRead: false,
      routeTo: "/member/goals",
      relatedId: 2,
      createdAt: "2025-06-29T13:15:00Z",
      metadata: {
        goalName: "Win 10 Ranked Matches",
        status: "Approved",
        reward: "$500 bonus",
        verifiedBy: "Team Manager"
      }
    },
    {
      id: "3",
      title: "Contract Documents Updated",
      message: "Red Bull Gaming has uploaded updated contract documents for your review.",
      type: "document",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/member/offers",
      relatedId: 3,
      createdAt: "2025-06-29T12:00:00Z",
      metadata: {
        brandName: "Red Bull Gaming",
        documentName: "Sponsorship Contract v2",
        changes: "Updated payment terms and deliverables",
        actionRequired: "Review and acknowledge"
      }
    },
    {
      id: "4",
      title: "Performance Tracking Sheet Shared",
      message: "Logitech G has shared your Q2 performance metrics spreadsheet.",
      type: "document",
      category: "info",
      priority: "medium",
      isRead: false,
      routeTo: "/member/my-sponsorships",
      relatedId: 4,
      createdAt: "2025-06-29T10:45:00Z",
      metadata: {
        brandName: "Logitech G",
        documentName: "Q2 Performance Metrics.xlsx",
        accessLevel: "View & Comment",
        sharedBy: "Brand Manager"
      }
    },
    {
      id: "5",
      title: "Goal Deadline Approaching",
      message: "Your goal 'Stream 20 hours this week' is due in 2 days. 75% completed.",
      type: "goal",
      category: "warning",
      priority: "high",
      isRead: false,
      routeTo: "/member/goals/1",
      relatedId: 5,
      createdAt: "2025-06-29T10:30:00Z",
      metadata: {
        goalName: "Stream 20 hours",
        progress: "75%",
        deadline: "2 days"
      }
    },
    {
      id: "2",
      title: "Payment Received",
      message: "Your monthly payment of $5,000 has been processed and deposited to your account.",
      type: "payment",
      category: "success",
      priority: "medium",
      isRead: false,
      routeTo: "/member/payouts",
      relatedId: 2,
      createdAt: "2025-06-27T09:00:00Z",
      metadata: {
        amount: "$5,000",
        paymentType: "Monthly Salary"
      }
    },
    {
      id: "3",
      title: "New Contract Offer",
      message: "ProGaming Corp has sent you a new contract offer for $75,000 annually.",
      type: "contract",
      category: "action_required",
      priority: "high",
      isRead: false,
      routeTo: "/member/offers",
      relatedId: 3,
      createdAt: "2025-06-27T08:45:00Z",
      metadata: {
        organizationName: "ProGaming Corp",
        offerAmount: "$75,000/year",
        contractType: "Full-time"
      }
    },
    {
      id: "4",
      title: "Sponsorship Milestone Complete",
      message: "Congratulations! You've completed the 'Social Media Engagement' milestone for Nike.",
      type: "sponsorship",
      category: "success",
      priority: "low",
      isRead: true,
      routeTo: "/member/sponsorships/1",
      relatedId: 4,
      createdAt: "2025-06-26T16:30:00Z",
      metadata: {
        sponsorName: "Nike",
        milestone: "Social Media Engagement",
        reward: "$2,000 bonus"
      }
    },
    {
      id: "5",
      title: "Team Meeting Reminder",
      message: "Team strategy meeting scheduled for tomorrow at 3:00 PM EST.",
      type: "team",
      category: "info",
      priority: "medium",
      isRead: true,
      routeTo: "/member/activity",
      relatedId: 5,
      createdAt: "2025-06-26T14:00:00Z",
      metadata: {
        meetingTime: "3:00 PM EST",
        meetingType: "Strategy Meeting"
      }
    },
    {
      id: "6",
      title: "Goal Submission Approved",
      message: "Your submission for 'Tournament Performance' goal has been verified and approved.",
      type: "goal",
      category: "success",
      priority: "medium",
      isRead: false,
      routeTo: "/member/goals/2",
      relatedId: 6,
      createdAt: "2025-06-26T11:20:00Z",
      metadata: {
        goalName: "Tournament Performance",
        verifiedBy: "Team Manager",
        reward: "Performance bonus"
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
      case "contract": return <FileText className="h-4 w-4" />;
      case "sponsorship": return <Award className="h-4 w-4" />;
      case "goal": return <Target className="h-4 w-4" />;
      case "payment": return <DollarSign className="h-4 w-4" />;
      case "team": return <Users className="h-4 w-4" />;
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
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold text-white">My Notifications</h1>
            <p className="text-gray-400 mt-2">
              Stay updated with your goals, payments, and team activities
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {actionRequiredCount > 0 && (
              <Badge className={`${getPriorityBadge("urgent")} px-3 py-1`}>
                {actionRequiredCount} Action Required
              </Badge>
            )}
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
                  <p className="text-sm text-gray-400">Total</p>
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
                <Mail className="h-8 w-8 text-orange-400" />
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
                  <p className="text-sm text-gray-400">Success</p>
                  <p className="text-2xl font-bold text-white">
                    {notifications.filter(n => n.category === "success").length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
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
                            {notification.metadata.amount && (
                              <span className="text-green-400">
                                Amount: {notification.metadata.amount}
                              </span>
                            )}
                            {notification.metadata.goalName && (
                              <span className="text-purple-400">
                                Goal: {notification.metadata.goalName}
                              </span>
                            )}
                            {notification.metadata.progress && (
                              <span className="text-blue-400">
                                Progress: {notification.metadata.progress}
                              </span>
                            )}
                            {notification.metadata.sponsorName && (
                              <span className="text-orange-400">
                                Sponsor: {notification.metadata.sponsorName}
                              </span>
                            )}
                          </div>
                        )}

                        {notification.category === "action_required" && (
                          <div className="mt-3">
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNotificationClick(notification);
                              }}
                            >
                              Take Action
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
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
    </MemberLayout>
  );
}