import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Target,
  Calendar,
  Users,
  DollarSign,
  Trophy,
  Clock,
  CheckCircle,
  AlertTriangle,
  Upload,
  FileText,
  MessageSquare,
  Activity,
  TrendingUp,
  Download,
  Edit,
  Bell,
  Shield,
  Play,
  Pause,
  RotateCcw,
  Archive,
  Eye,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function GoalViewPage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [showProofModal, setShowProofModal] = useState(false);
  const [selectedMetricId, setSelectedMetricId] = useState(null);

  // Sample goal data - will be replaced with API calls
  const goal = {
    id: 1,
    contractId: "CT-000001",
    title: "Stream 100 Hours - Sponsor Partnership",
    description: "Complete 100 hours of streaming for our Logitech sponsorship deal. Must maintain average viewership above 1000 and engage with chat actively during streams.",
    type: "Sponsorship Deliverable",
    goalPeriod: "Monthly",
    assignedTo: [
      { id: 1, name: "Alex Chen", role: "Pro Player", avatar: "/api/placeholder/32/32", progress: 85 },
      { id: 2, name: "Sarah Kim", role: "Content Creator", avatar: "/api/placeholder/32/32", progress: 92 }
    ],
    status: "active",
    priority: "high",
    startDate: "2025-01-01",
    endDate: "2025-01-31",
    daysRemaining: 6,
    progress: 88,
    baseCompensation: 5000,
    currency: "USD",
    contractPlan: "pro",
    createdBy: "Admin User",
    createdAt: "2025-01-01T00:00:00Z",
    
    performanceMetrics: [
      {
        id: "metric_1",
        name: "Stream Hours",
        type: "numerical",
        targetValue: 100,
        currentValue: 88,
        unit: "hours",
        proofRequired: true,
        proofType: "gamers-tag",
        gamersTagDataPoint: "total_stream_hours",
        verificationMethod: "automated",
        progress: 88,
        status: "in_progress",
        lastUpdated: "2025-01-25T14:30:00Z"
      },
      {
        id: "metric_2",
        name: "Average Viewership",
        type: "numerical",
        targetValue: 1000,
        currentValue: 1250,
        unit: "viewers",
        proofRequired: true,
        proofType: "manual",
        verificationMethod: "manual",
        progress: 125,
        status: "completed",
        lastUpdated: "2025-01-24T18:00:00Z"
      },
      {
        id: "metric_3",
        name: "Chat Engagement Rate",
        type: "percentage",
        targetValue: 75,
        currentValue: 82,
        unit: "%",
        proofRequired: false,
        verificationMethod: "automated",
        progress: 109,
        status: "completed",
        lastUpdated: "2025-01-25T12:00:00Z"
      }
    ],
    
    performanceBonuses: [
      {
        id: "bonus_1",
        type: "flat",
        amount: 1000,
        triggerMetric: "metric_1",
        description: "Bonus for exceeding 110 hours",
        status: "pending"
      },
      {
        id: "bonus_2",
        type: "percentage",
        amount: 10,
        triggerMetric: "metric_2",
        description: "10% bonus for maintaining 1200+ average viewers",
        status: "earned"
      }
    ],
    
    submissions: [
      {
        id: 1,
        metricId: "metric_1",
        userId: 1,
        userName: "Alex Chen",
        submissionType: "gamers-tag",
        submissionValue: "88 hours",
        status: "approved",
        submittedAt: "2025-01-25T14:30:00Z",
        verifiedAt: "2025-01-25T15:00:00Z",
        verifiedBy: "System Auto-Sync"
      },
      {
        id: 2,
        metricId: "metric_2",
        userId: 2,
        userName: "Sarah Kim",
        submissionType: "manual",
        submissionValue: "1250 average viewers",
        status: "pending",
        submittedAt: "2025-01-24T18:00:00Z",
        adminNotes: "Please provide analytics screenshot"
      }
    ],
    
    comments: [
      {
        id: 1,
        userId: 1,
        userName: "Alex Chen",
        userAvatar: "/api/placeholder/32/32",
        comment: "Streaming schedule has been consistent. On track to exceed target!",
        commentType: "general",
        createdAt: "2025-01-20T10:30:00Z"
      },
      {
        id: 2,
        userId: 999,
        userName: "Admin User",
        userAvatar: "/api/placeholder/32/32",
        comment: "Great progress team! The viewership numbers are looking excellent.",
        commentType: "verification",
        isInternal: false,
        createdAt: "2025-01-22T15:45:00Z"
      }
    ],
    
    progressHistory: [
      { date: "2025-01-01", value: 0 },
      { date: "2025-01-05", value: 15 },
      { date: "2025-01-10", value: 32 },
      { date: "2025-01-15", value: 55 },
      { date: "2025-01-20", value: 72 },
      { date: "2025-01-25", value: 88 }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'disputed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'not_started': return 'bg-white/10 text-gray-400 border-white/20';
      case 'overdue': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getSubmissionStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'requires-revision': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const openProofModal = (metricId: string) => {
    setSelectedMetricId(metricId);
    setShowProofModal(true);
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
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold text-white">{goal.title}</h1>
                <Badge className={getStatusColor(goal.status)}>
                  <Activity className="w-4 h-4 mr-1" />
                  {goal.status.charAt(0).toUpperCase() + goal.status.slice(1)}
                </Badge>
                {goal.contractId && (
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                    {goal.contractId}
                  </Badge>
                )}
              </div>
              <p className="text-white/80">{goal.description}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat
            </Button>
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => setLocation(`/admin/goals/${goal.id}/edit`)}
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Goal
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Progress</p>
                  <p className="text-xl font-bold text-white">{goal.progress}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Days Left</p>
                  <p className="text-xl font-bold text-white">{goal.daysRemaining}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Assigned</p>
                  <p className="text-xl font-bold text-white">{goal.assignedTo.length}</p>
                </div>
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Reward</p>
                  <p className="text-xl font-bold text-white">${goal.baseCompensation.toLocaleString()}</p>
                </div>
                <Trophy className="w-8 h-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">Metrics</p>
                  <p className="text-xl font-bold text-white">{goal.performanceMetrics.length}</p>
                </div>
                <Target className="w-8 h-8 text-red-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-black border border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/10">Overview</TabsTrigger>
            <TabsTrigger value="metrics" className="text-white data-[state=active]:bg-white/10">Metrics</TabsTrigger>
            <TabsTrigger value="submissions" className="text-white data-[state=active]:bg-white/10">Submissions</TabsTrigger>
            <TabsTrigger value="progress" className="text-white data-[state=active]:bg-white/10">Progress</TabsTrigger>
            <TabsTrigger value="rewards" className="text-white data-[state=active]:bg-white/10">Rewards</TabsTrigger>
            <TabsTrigger value="comments" className="text-white data-[state=active]:bg-white/10">Comments</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Goal Details */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Goal Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-white/60 text-sm">Type:</span>
                      <p className="text-white font-medium">{goal.type}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">Period:</span>
                      <p className="text-white font-medium">{goal.goalPeriod}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">Start Date:</span>
                      <p className="text-white font-medium">{new Date(goal.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">End Date:</span>
                      <p className="text-white font-medium">{new Date(goal.endDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">Created By:</span>
                      <p className="text-white font-medium">{goal.createdBy}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">Plan:</span>
                      <p className="text-white font-medium capitalize">{goal.contractPlan}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Assigned Members */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Assigned Members</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {goal.assignedTo.map(member => (
                      <div key={member.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/10">
                        <div className="flex items-center space-x-3">
                          <img src={member.avatar} alt={member.name} className="w-10 h-10" />
                          <div>
                            <h4 className="text-white font-medium">{member.name}</h4>
                            <p className="text-white/60 text-sm">{member.role}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{member.progress}%</p>
                          <div className="w-20 bg-white/10 h-2 mt-1">
                            <div 
                              className="h-2 bg-blue-500 transition-all"
                              style={{ width: `${member.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Overall Progress */}
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Overall Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Completion Rate</span>
                    <span className="text-xl font-bold text-white">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-4">
                    <div 
                      className={`h-4 transition-all ${
                        goal.progress >= 100 ? 'bg-green-500' : 
                        goal.progress >= 75 ? 'bg-blue-500' : 
                        goal.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(goal.progress, 100)}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-4 gap-4 text-center text-sm">
                    <div>
                      <p className="text-white/60">Started</p>
                      <p className="text-white font-medium">{new Date(goal.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-white/60">Progress</p>
                      <p className="text-white font-medium">{goal.progress}%</p>
                    </div>
                    <div>
                      <p className="text-white/60">Days Left</p>
                      <p className="text-white font-medium">{goal.daysRemaining}</p>
                    </div>
                    <div>
                      <p className="text-white/60">Ending</p>
                      <p className="text-white font-medium">{new Date(goal.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {goal.performanceMetrics.map(metric => (
                <Card key={metric.id} className="bg-black border border-white/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CardTitle className="text-white">{metric.name}</CardTitle>
                        <Badge className={getMetricStatusColor(metric.status)}>
                          {metric.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        {metric.proofRequired && (
                          <Button 
                            size="sm" 
                            className="btn-primary"
                            onClick={() => openProofModal(metric.id)}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Submit Proof
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="bg-black/50 border-white/20 text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white/80">Progress</span>
                          <span className="text-white font-medium">
                            {metric.currentValue}/{metric.targetValue} {metric.unit}
                          </span>
                        </div>
                        <div className="w-full bg-white/10 h-3 mb-3">
                          <div 
                            className={`h-3 transition-all ${
                              metric.progress >= 100 ? 'bg-green-500' : 
                              metric.progress >= 75 ? 'bg-blue-500' : 
                              metric.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.min(metric.progress, 100)}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-white/60">Current</p>
                            <p className="text-white font-medium">{metric.currentValue} {metric.unit}</p>
                          </div>
                          <div>
                            <p className="text-white/60">Target</p>
                            <p className="text-white font-medium">{metric.targetValue} {metric.unit}</p>
                          </div>
                          <div>
                            <p className="text-white/60">Progress</p>
                            <p className="text-white font-medium">{metric.progress}%</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <span className="text-white/60 text-sm">Type:</span>
                          <p className="text-white capitalize">{metric.type}</p>
                        </div>
                        <div>
                          <span className="text-white/60 text-sm">Proof Required:</span>
                          <p className="text-white">{metric.proofRequired ? 'Yes' : 'No'}</p>
                        </div>
                        {metric.proofRequired && (
                          <div>
                            <span className="text-white/60 text-sm">Proof Type:</span>
                            <p className="text-white capitalize">{metric.proofType.replace('_', ' ')}</p>
                          </div>
                        )}
                        <div>
                          <span className="text-white/60 text-sm">Last Updated:</span>
                          <p className="text-white text-sm">{new Date(metric.lastUpdated).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="submissions" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Proof Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goal.submissions.map(submission => (
                    <div key={submission.id} className="p-4 bg-white/5 border border-white/10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-white font-medium">
                              {goal.performanceMetrics.find(m => m.id === submission.metricId)?.name}
                            </h4>
                            <Badge className={getSubmissionStatusColor(submission.status)}>
                              {submission.status.replace('_', ' ')}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-white/60">Submitted by:</span>
                              <p className="text-white">{submission.userName}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Value:</span>
                              <p className="text-white">{submission.submissionValue}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Date:</span>
                              <p className="text-white">{new Date(submission.submittedAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          {submission.adminNotes && (
                            <div className="mt-3">
                              <span className="text-white/60 text-sm">Admin Notes:</span>
                              <p className="text-yellow-400 text-sm">{submission.adminNotes}</p>
                            </div>
                          )}
                          
                          {submission.verifiedAt && (
                            <div className="mt-3">
                              <span className="text-white/60 text-sm">Verified by:</span>
                              <p className="text-green-400 text-sm">
                                {submission.verifiedBy} on {new Date(submission.verifiedAt).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {submission.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
                                <ThumbsUp className="w-4 h-4 mr-1" />
                                Approve
                              </Button>
                              <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white">
                                <ThumbsDown className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </>
                          )}
                          <Button variant="outline" size="sm" className="bg-black/50 border-white/20 text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {goal.submissions.length === 0 && (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-white mb-2">No submissions yet</h3>
                      <p className="text-white/60">Proof submissions will appear here when members upload them.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Progress Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goal.progressHistory.map((entry, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="w-12 text-white/60 text-sm">{entry.date}</div>
                      <div className="flex-1 bg-white/10 h-2">
                        <div 
                          className="h-2 bg-blue-500 transition-all"
                          style={{ width: `${entry.value}%` }}
                        />
                      </div>
                      <div className="w-16 text-white text-sm font-medium">{entry.value}%</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Base Compensation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-3xl font-bold text-white mb-2">
                      ${goal.baseCompensation.toLocaleString()}
                    </div>
                    <p className="text-white/60">Base reward for goal completion</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Performance Bonuses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {goal.performanceBonuses.map(bonus => (
                      <div key={bonus.id} className="p-3 bg-white/5 border border-white/10">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-white font-medium">
                              {bonus.type === 'flat' ? `$${bonus.amount}` : `${bonus.amount}%`} Bonus
                            </h4>
                            <p className="text-white/60 text-sm">{bonus.description}</p>
                          </div>
                          <Badge className={bonus.status === 'earned' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                            {bonus.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="comments" className="space-y-6">
            <Card className="bg-black border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Comments & Communication</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  {goal.comments.map(comment => (
                    <div key={comment.id} className="flex items-start space-x-3 p-4 bg-white/5 border border-white/10">
                      <img src={comment.userAvatar} alt={comment.userName} className="w-8 h-8" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="text-white font-medium text-sm">{comment.userName}</h4>
                          <span className="text-white/60 text-xs">{new Date(comment.createdAt).toLocaleDateString()}</span>
                          {comment.commentType !== 'general' && (
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                              {comment.commentType}
                            </Badge>
                          )}
                        </div>
                        <p className="text-white/80 text-sm">{comment.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-white/20 pt-4">
                  <Textarea
                    placeholder="Add a comment..."
                    className="bg-black/20 border-white/20 text-white mb-3"
                  />
                  <Button className="btn-primary">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Post Comment
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Proof Submission Modal */}
        <Dialog open={showProofModal} onOpenChange={setShowProofModal}>
          <DialogContent className="bg-black border-white/20 text-white">
            <DialogHeader>
              <DialogTitle>Submit Proof</DialogTitle>
              <DialogDescription className="text-white/60">
                Upload or provide proof for the selected metric
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Submission Type
                </label>
                <select className="w-full bg-black/20 border border-white/20 text-white px-3 py-2">
                  <option value="file" className="bg-black text-white">File Upload</option>
                  <option value="link" className="bg-black text-white">Link/URL</option>
                  <option value="manual" className="bg-black text-white">Manual Input</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Proof Value
                </label>
                <Input
                  placeholder="Enter value or upload file"
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Notes (Optional)
                </label>
                <Textarea
                  placeholder="Additional information about this submission"
                  className="bg-black/20 border-white/20 text-white"
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowProofModal(false)}>
                  Cancel
                </Button>
                <Button className="btn-primary">
                  Submit Proof
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}