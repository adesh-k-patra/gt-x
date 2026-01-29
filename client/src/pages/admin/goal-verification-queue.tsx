import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft,
  Shield,
  Clock,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  FileText,
  Calendar,
  Users,
  Filter,
  Search,
  MoreHorizontal,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Download,
  Flag,
  Star,
  Zap
} from "lucide-react";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function GoalVerificationQueuePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  // Sample verification queue data
  const queueStats = [
    {
      title: "Pending Reviews",
      value: "7",
      change: "2 urgent",
      icon: Clock,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      title: "Today's Queue",
      value: "12",
      change: "3 completed",
      icon: Calendar,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "High Priority",
      value: "3",
      change: "Needs attention",
      icon: AlertTriangle,
      color: "text-red-400",
      bgColor: "bg-red-500/10"
    },
    {
      title: "Avg. Review Time",
      value: "2.4h",
      change: "Within SLA",
      icon: Zap,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    }
  ];

  const verificationQueue = [
    {
      id: 1,
      goalId: 1,
      goalTitle: "Stream 100 Hours - Sponsor Partnership",
      submissionId: 1,
      metricName: "Stream Hours",
      submittedBy: "Alex Chen",
      submitterAvatar: "/api/placeholder/32/32",
      submissionType: "gamers-tag",
      submissionValue: "88 hours",
      submissionData: {
        platform: "Twitch",
        streamCount: 45,
        averageLength: "1.96 hours"
      },
      priority: "normal",
      status: "pending",
      dueDate: "2025-01-26T12:00:00Z",
      submittedAt: "2025-01-25T14:30:00Z",
      assignedTo: null,
      escalated: false,
      attachments: ["twitch_analytics_jan2025.pdf", "stream_schedule.xlsx"]
    },
    {
      id: 2,
      goalId: 2,
      goalTitle: "Tournament Performance - Q1 2025",
      submissionId: 2,
      metricName: "Tournament Wins",
      submittedBy: "Marcus Rodriguez",
      submitterAvatar: "/api/placeholder/32/32",
      submissionType: "manual",
      submissionValue: "3 wins",
      submissionData: {
        tournaments: ["Valorant Masters", "ESL Pro League", "Champions Cup"],
        dates: ["2025-01-15", "2025-01-20", "2025-01-22"]
      },
      priority: "high",
      status: "in-review",
      dueDate: "2025-01-25T18:00:00Z",
      submittedAt: "2025-01-23T10:15:00Z",
      assignedTo: "Admin User",
      escalated: true,
      attachments: ["tournament_results.pdf", "match_history.png"]
    },
    {
      id: 3,
      goalId: 3,
      goalTitle: "Content Creation - Weekly Uploads",
      submissionId: 3,
      metricName: "Videos Posted",
      submittedBy: "Sarah Kim",
      submitterAvatar: "/api/placeholder/32/32",
      submissionType: "link",
      submissionValue: "5 videos",
      submissionData: {
        platform: "YouTube",
        videoIds: ["abc123", "def456", "ghi789", "jkl012", "mno345"],
        totalViews: 125000,
        averageEngagement: "8.5%"
      },
      priority: "normal",
      status: "pending",
      dueDate: "2025-01-27T09:00:00Z",
      submittedAt: "2025-01-25T16:45:00Z",
      assignedTo: null,
      escalated: false,
      attachments: ["youtube_analytics.png"]
    },
    {
      id: 4,
      goalId: 1,
      goalTitle: "Stream 100 Hours - Sponsor Partnership",
      submissionId: 4,
      metricName: "Average Viewership",
      submittedBy: "Alex Chen",
      submitterAvatar: "/api/placeholder/32/32",
      submissionType: "file",
      submissionValue: "1250 average viewers",
      submissionData: {
        peakViewers: 2500,
        lowestViewers: 850,
        totalStreamHours: 88,
        uniqueViewers: 15000
      },
      priority: "urgent",
      status: "pending",
      dueDate: "2025-01-25T20:00:00Z",
      submittedAt: "2025-01-25T18:00:00Z",
      assignedTo: null,
      escalated: false,
      attachments: ["viewership_report.pdf", "chat_engagement.xlsx"]
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'normal': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'low': return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'in-review': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'escalated': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <Flag className="w-4 h-4" />;
      case 'normal': return <Star className="w-4 h-4" />;
      case 'low': return <Clock className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const isOverdue = (dueDate: string) => {
    return new Date(dueDate) < new Date();
  };

  const getTimeUntilDue = (dueDate: string) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffMs = due.getTime() - now.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMs < 0) {
      const overdueDays = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60 * 24));
      return overdueDays > 0 ? `${overdueDays} days overdue` : `${Math.abs(diffHours)} hours overdue`;
    }
    
    if (diffDays > 0) {
      return `${diffDays} days`;
    } else if (diffHours > 0) {
      return `${diffHours} hours`;
    } else {
      return "< 1 hour";
    }
  };

  const filteredQueue = verificationQueue.filter(item => {
    const matchesSearch = item.goalTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.metricName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.submittedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = selectedPriority === "all" || item.priority === selectedPriority;
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
    
    return matchesSearch && matchesPriority && matchesStatus;
  });

  const openVerificationModal = (submission: any) => {
    setSelectedSubmission(submission);
    setShowVerificationModal(true);
  };

  const handleApprove = (submissionId: number) => {
    apiRequest("POST", `/api/admin/goals/submissions/${submissionId}/approve`, {})
      .then(() => {
        toast({
          title: "Submission Approved",
          description: "Goal proof has been approved successfully.",
        });
        // Refresh the list
        window.location.reload();
      })
      .catch(error => {
        toast({
          title: "Error",
          description: error.message || "Failed to approve submission. Please try again.",
          variant: "destructive",
        });
      });
  };

  const handleReject = (submissionId: number) => {
    apiRequest("POST", `/api/admin/goals/submissions/${submissionId}/reject`, { reason: rejectionReason })
      .then(() => {
        toast({
          title: "Submission Rejected",
          description: "Goal proof has been rejected.",
        });
        setShowRejectModal(false);
        setRejectionReason("");
        // Refresh the list
        window.location.reload();
      })
      .catch(error => {
        toast({
          title: "Error",
          description: error.message || "Failed to reject submission. Please try again.",
          variant: "destructive",
        });
      });
  };

  const assignToMe = (submissionId: number) => {
    apiRequest("POST", `/api/admin/goals/submissions/${submissionId}/assign`, {})
      .then(() => {
        toast({
          title: "Assigned Successfully",
          description: "Submission has been assigned to you.",
        });
        // Refresh the list
        window.location.reload();
      })
      .catch(error => {
        toast({
          title: "Error",
          description: error.message || "Failed to assign submission. Please try again.",
          variant: "destructive",
        });
      });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setLocation("/admin/goals")}
              className="text-black"
            >
              <ArrowLeft className="w-4 h-4 text-black" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-white">Verification Queue</h1>
              <p className="text-white/80 mt-2">Review and verify goal submissions</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export Queue
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {queueStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-sm text-white/50 mt-1">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} border border-white/20 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="bg-black border border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                <Input 
                  placeholder="Search by goal, metric, or submitter..." 
                  className="bg-black/20 border-white/20 text-white pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-3">
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Priorities</option>
                  <option value="urgent" className="bg-black text-white">Urgent</option>
                  <option value="high" className="bg-black text-white">High</option>
                  <option value="normal" className="bg-black text-white">Normal</option>
                  <option value="low" className="bg-black text-white">Low</option>
                </select>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Status</option>
                  <option value="pending" className="bg-black text-white">Pending</option>
                  <option value="in-review" className="bg-black text-white">In Review</option>
                  <option value="completed" className="bg-black text-white">Completed</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Verification Queue */}
        <Card className="bg-black border border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Submissions Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredQueue.map((item) => (
                <div key={item.id} className="p-6 bg-black/30 border border-white/20 hover:border-white/30 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                        <Shield className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">{item.metricName}</h3>
                          <Badge className={getPriorityColor(item.priority)}>
                            {getPriorityIcon(item.priority)}
                            <span className="ml-1 capitalize">{item.priority}</span>
                          </Badge>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('-', ' ')}
                          </Badge>
                          {item.escalated && (
                            <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                              Escalated
                            </Badge>
                          )}
                        </div>
                        
                        <p className="text-white/80 mb-3">{item.goalTitle}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-white/60">Submitted by:</span>
                            <div className="flex items-center space-x-2 mt-1">
                              <img src={item.submitterAvatar} alt={item.submittedBy} className="w-6 h-6" />
                              <p className="text-white">{item.submittedBy}</p>
                            </div>
                          </div>
                          <div>
                            <span className="text-white/60">Value:</span>
                            <p className="text-white font-medium mt-1">{item.submissionValue}</p>
                          </div>
                          <div>
                            <span className="text-white/60">Type:</span>
                            <p className="text-white capitalize mt-1">{item.submissionType.replace('-', ' ')}</p>
                          </div>
                          <div>
                            <span className="text-white/60">Due:</span>
                            <p className={`font-medium mt-1 ${isOverdue(item.dueDate) ? 'text-red-400' : 'text-white'}`}>
                              {getTimeUntilDue(item.dueDate)}
                            </p>
                          </div>
                        </div>
                        
                        {item.attachments.length > 0 && (
                          <div className="mt-3">
                            <span className="text-white/60 text-sm">Attachments:</span>
                            <div className="flex items-center space-x-2 mt-1">
                              {item.attachments.map((attachment, index) => (
                                <Badge key={index} className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                                  <FileText className="w-3 h-3 mr-1" />
                                  {attachment}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {item.assignedTo && (
                          <div className="mt-3">
                            <span className="text-white/60 text-sm">Assigned to:</span>
                            <p className="text-blue-400 font-medium">{item.assignedTo}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <div className="text-right text-sm">
                        <div className="text-white/60">
                          Submitted {new Date(item.submittedAt).toLocaleDateString()}
                        </div>
                        <div className={`font-medium ${isOverdue(item.dueDate) ? 'text-red-400' : 'text-white'}`}>
                          Due {new Date(item.dueDate).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button 
                          size="sm" 
                          className="btn-primary"
                          onClick={() => openVerificationModal(item)}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Review
                        </Button>
                        
                        {!item.assignedTo && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="bg-black/50 border-white/20 text-white"
                            onClick={() => assignToMe(item.id)}
                          >
                            Assign to Me
                          </Button>
                        )}
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 text-white hover:bg-white/10">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-black border-white/20">
                            <DropdownMenuItem 
                              className="text-green-400 hover:bg-green-500/10"
                              onClick={() => handleApprove(item.id)}
                            >
                              <ThumbsUp className="mr-2 h-4 w-4" />
                              Quick Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-400 hover:bg-red-500/10"
                              onClick={() => handleReject(item.id)}
                            >
                              <ThumbsDown className="mr-2 h-4 w-4" />
                              Quick Reject
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-white hover:bg-white/10"
                              onClick={() => setLocation(`/admin/goals/${item.goalId}`)}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Goal
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-white hover:bg-white/10">
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Add Comment
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredQueue.length === 0 && (
              <div className="text-center py-12">
                <Shield className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No submissions found</h3>
                <p className="text-white/60">
                  {searchTerm || selectedPriority !== "all" || selectedStatus !== "all"
                    ? "Try adjusting your filters to see more results."
                    : "All submissions have been reviewed."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verification Modal */}
        <Dialog open={showVerificationModal} onOpenChange={setShowVerificationModal}>
          <DialogContent className="bg-black border-white/20 text-white max-w-4xl">
            <DialogHeader>
              <DialogTitle>Review Submission</DialogTitle>
              <DialogDescription className="text-white/60">
                Review and verify the submitted proof
              </DialogDescription>
            </DialogHeader>
            
            {selectedSubmission && (
              <div className="space-y-6">
                {/* Submission Details */}
                <Card className="bg-black/20 border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Submission Details</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-white/60">Goal:</span>
                      <p className="text-white font-medium">{selectedSubmission.goalTitle}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Metric:</span>
                      <p className="text-white font-medium">{selectedSubmission.metricName}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Submitted by:</span>
                      <p className="text-white font-medium">{selectedSubmission.submittedBy}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Value:</span>
                      <p className="text-white font-medium">{selectedSubmission.submissionValue}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Type:</span>
                      <p className="text-white font-medium capitalize">{selectedSubmission.submissionType.replace('-', ' ')}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Submitted:</span>
                      <p className="text-white font-medium">{new Date(selectedSubmission.submittedAt).toLocaleDateString()}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Submission Data */}
                <Card className="bg-black/20 border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Submission Data</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-white/80 text-sm whitespace-pre-wrap">
                      {JSON.stringify(selectedSubmission.submissionData, null, 2)}
                    </pre>
                  </CardContent>
                </Card>

                {/* Attachments */}
                {selectedSubmission.attachments.length > 0 && (
                  <Card className="bg-black/20 border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white text-sm">Attachments</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        {selectedSubmission.attachments.map((attachment: any, index: number) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-white/5 border border-white/10">
                            <div className="flex items-center space-x-2">
                              <FileText className="w-4 h-4 text-blue-400" />
                              <span className="text-white text-sm">{attachment}</span>
                            </div>
                            <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Verification Decision */}
                <Card className="bg-black/20 border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white text-sm">Verification Decision</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Admin Notes
                      </label>
                      <Textarea
                        placeholder="Add notes about your verification decision..."
                        className="bg-black/20 border-white/20 text-white"
                      />
                    </div>
                    
                    <div className="flex justify-end space-x-3">
                      <Button variant="outline" onClick={() => setShowVerificationModal(false)}>
                        Cancel
                      </Button>
                      <Button 
                        className="bg-red-500 hover:bg-red-600 text-white"
                        onClick={() => {
                          handleReject(selectedSubmission.id);
                          setShowVerificationModal(false);
                        }}
                      >
                        <ThumbsDown className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button 
                        className="bg-green-500 hover:bg-green-600 text-white"
                        onClick={() => {
                          handleApprove(selectedSubmission.id);
                          setShowVerificationModal(false);
                        }}
                      >
                        <ThumbsUp className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}