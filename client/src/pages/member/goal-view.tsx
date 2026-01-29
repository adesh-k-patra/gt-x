import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft,
  Target,
  Calendar,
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
  Eye,
  Link2,
  Type,
  Gamepad2,
  Star,
  User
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

export default function MemberGoalViewPage() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);

  // Sample goal data from member perspective
  const goal = {
    id: 1,
    contractId: "CT-000001",
    title: "Stream 100 Hours - Sponsor Partnership",
    description: "Complete 100 hours of streaming for our Logitech sponsorship deal. Must maintain average viewership above 1000 and engage with chat actively during streams.",
    type: "Sponsorship Deliverable",
    goalPeriod: "Monthly",
    status: "active",
    priority: "high",
    startDate: "2025-01-01",
    endDate: "2025-01-31",
    daysRemaining: 6,
    progress: 88,
    baseCompensation: 5000,
    currency: "USD",
    contractPlan: "pro",
    
    performanceMetrics: [
      {
        id: "metric_1",
        name: "Stream Hours",
        type: "numerical",
        targetValue: 100,
        currentValue: 88,
        unit: "hours",
        progress: 88,
        status: "in_progress",
        proofRequired: true,
        proofType: "gamers-tag",
        gamersTagDataPoint: "total_stream_hours",
        verificationMethod: "automated",
        hasSubmission: true,
        submissionStatus: "approved",
        lastUpdated: "2025-01-25T14:30:00Z"
      },
      {
        id: "metric_2",
        name: "Average Viewership",
        type: "numerical",
        targetValue: 1000,
        currentValue: 1250,
        unit: "viewers",
        progress: 125,
        status: "completed",
        proofRequired: true,
        proofType: "manual",
        verificationMethod: "manual",
        hasSubmission: true,
        submissionStatus: "pending",
        lastUpdated: "2025-01-24T18:00:00Z"
      },
      {
        id: "metric_3",
        name: "Chat Engagement Rate",
        type: "percentage",
        targetValue: 75,
        currentValue: 82,
        unit: "%",
        progress: 109,
        status: "completed",
        proofRequired: false,
        verificationMethod: "automated",
        hasSubmission: false,
        submissionStatus: null,
        lastUpdated: "2025-01-25T12:00:00Z"
      }
    ],
    
    availableBonuses: [
      {
        id: "bonus_1",
        type: "flat",
        amount: 1000,
        description: "Bonus for exceeding 110 hours",
        requirement: "Stream Hours > 110",
        status: "available",
        currentProgress: 88,
        targetValue: 110
      },
      {
        id: "bonus_2",
        type: "percentage",
        amount: 10,
        description: "10% bonus for maintaining 1200+ average viewers",
        requirement: "Average Viewership >= 1200",
        status: "earned",
        currentProgress: 1250,
        targetValue: 1200
      }
    ],
    
    mySubmissions: [
      {
        id: 1,
        metricId: "metric_1",
        metricName: "Stream Hours",
        submissionType: "gamers-tag",
        submissionValue: "88 hours",
        status: "approved",
        submittedAt: "2025-01-25T14:30:00Z",
        verifiedAt: "2025-01-25T15:00:00Z",
        verifiedBy: "System Auto-Sync",
        adminNotes: null
      },
      {
        id: 2,
        metricId: "metric_2",
        metricName: "Average Viewership",
        submissionType: "manual",
        submissionValue: "1250 average viewers",
        status: "pending",
        submittedAt: "2025-01-24T18:00:00Z",
        verifiedAt: null,
        verifiedBy: null,
        adminNotes: "Please provide analytics screenshot"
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
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const getSubmissionStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const openSubmissionModal = (metric) => {
    setSelectedMetric(metric);
    setShowSubmissionModal(true);
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setLocation("/member/goals")}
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
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-black border border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/60 text-sm">My Progress</p>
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
                  <p className="text-white/60 text-sm">Base Reward</p>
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
          <TabsList className="grid w-full grid-cols-5 bg-black border border-white/20">
            <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/10">Overview</TabsTrigger>
            <TabsTrigger value="metrics" className="text-white data-[state=active]:bg-white/10">My Metrics</TabsTrigger>
            <TabsTrigger value="submissions" className="text-white data-[state=active]:bg-white/10">Submissions</TabsTrigger>
            <TabsTrigger value="bonuses" className="text-white data-[state=active]:bg-white/10">Bonuses</TabsTrigger>
            <TabsTrigger value="progress" className="text-white data-[state=active]:bg-white/10">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Goal Information */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Goal Information</CardTitle>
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
                      <span className="text-white/60 text-sm">Base Reward:</span>
                      <p className="text-white font-medium">${goal.baseCompensation.toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-white/60 text-sm">Plan Type:</span>
                      <p className="text-white font-medium capitalize">{goal.contractPlan}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Overall Progress */}
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">My Progress</CardTitle>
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
                    <div className="grid grid-cols-3 gap-4 text-center text-sm">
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
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Available Bonuses Summary */}
            {goal.availableBonuses.length > 0 && (
              <Card className="bg-black border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Available Bonuses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {goal.availableBonuses.map(bonus => (
                      <div key={bonus.id} className="p-4 bg-yellow-500/10 border border-yellow-500/20">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-yellow-400 font-medium">
                            {bonus.type === 'flat' ? `$${bonus.amount}` : `${bonus.amount}%`} Bonus
                          </h4>
                          <Badge className={bonus.status === 'earned' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                            {bonus.status}
                          </Badge>
                        </div>
                        <p className="text-white/80 text-sm mb-2">{bonus.description}</p>
                        <p className="text-white/60 text-xs">{bonus.requirement}</p>
                        {bonus.status === 'available' && (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/60">Progress</span>
                              <span className="text-white">{bonus.currentProgress}/{bonus.targetValue}</span>
                            </div>
                            <div className="w-full bg-white/10 h-1 mt-1">
                              <div 
                                className="h-1 bg-yellow-500"
                                style={{ width: `${Math.min((bonus.currentProgress / bonus.targetValue) * 100, 100)}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="metrics" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {goal.performanceMetrics.map(metric => (
                <Card key={metric.id} className="bg-black border border-white/20">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <CardTitle className="text-white">{metric.name}</CardTitle>
                        <Badge className={metric.status === 'completed' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-blue-500/20 text-blue-400 border-blue-500/30'}>
                          {metric.status.replace('_', ' ')}
                        </Badge>
                        {metric.hasSubmission && (
                          <Badge className={getSubmissionStatusColor(metric.submissionStatus)}>
                            {metric.submissionStatus}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {metric.proofRequired && (!metric.hasSubmission || metric.submissionStatus === 'rejected') && (
                          <Button 
                            size="sm" 
                            className="btn-primary"
                            onClick={() => openSubmissionModal(metric)}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            {metric.hasSubmission ? 'Resubmit' : 'Submit Proof'}
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-white/80">My Progress</span>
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
                        <div className="grid grid-cols-4 gap-4 text-sm">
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
                          <div>
                            <p className="text-white/60">Status</p>
                            <p className="text-white font-medium capitalize">{metric.status.replace('_', ' ')}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm border-t border-white/20 pt-4">
                        <div>
                          <span className="text-white/60">Proof Required:</span>
                          <p className="text-white">{metric.proofRequired ? 'Yes' : 'No'}</p>
                        </div>
                        {metric.proofRequired && (
                          <div>
                            <span className="text-white/60">Proof Type:</span>
                            <p className="text-white capitalize">{metric.proofType?.replace('_', ' ')}</p>
                          </div>
                        )}
                        <div>
                          <span className="text-white/60">Verification:</span>
                          <p className="text-white capitalize">{metric.verificationMethod}</p>
                        </div>
                        <div>
                          <span className="text-white/60">Last Updated:</span>
                          <p className="text-white">{new Date(metric.lastUpdated).toLocaleDateString()}</p>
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
                <CardTitle className="text-white">My Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {goal.mySubmissions.map(submission => (
                    <div key={submission.id} className="p-4 bg-white/5 border border-white/10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-white font-medium">{submission.metricName}</h4>
                            <Badge className={getSubmissionStatusColor(submission.status)}>
                              {submission.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-white/60">Type:</span>
                              <p className="text-white capitalize">{submission.submissionType.replace('-', ' ')}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Value:</span>
                              <p className="text-white">{submission.submissionValue}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Submitted:</span>
                              <p className="text-white">{new Date(submission.submittedAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          {submission.verifiedAt && (
                            <div className="mt-3">
                              <span className="text-white/60 text-sm">Verified by:</span>
                              <p className="text-green-400 text-sm">
                                {submission.verifiedBy} on {new Date(submission.verifiedAt).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                          
                          {submission.adminNotes && (
                            <div className="mt-3">
                              <span className="text-white/60 text-sm">Admin Notes:</span>
                              <p className="text-yellow-400 text-sm">{submission.adminNotes}</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {submission.status === "rejected" && (
                            <Button 
                              size="sm" 
                              className="bg-yellow-500 hover:bg-yellow-600 text-black"
                              onClick={() => {
                                const metric = goal.performanceMetrics.find(m => m.id === submission.metricId);
                                if (metric) openSubmissionModal(metric);
                              }}
                            >
                              <Upload className="w-4 h-4 mr-1" />
                              Resubmit
                            </Button>
                          )}
                          <Button variant="outline" size="sm" className="bg-black/50 border-white/20 text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {goal.mySubmissions.length === 0 && (
                    <div className="text-center py-8">
                      <FileText className="w-12 h-12 text-white/20 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-white mb-2">No submissions yet</h3>
                      <p className="text-white/60">Submit proof for your metrics to track progress.</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bonuses" className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {goal.availableBonuses.map(bonus => (
                <Card key={bonus.id} className="bg-black border border-white/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">
                        {bonus.type === 'flat' ? `$${bonus.amount}` : `${bonus.amount}%`} Bonus
                      </CardTitle>
                      <Badge className={bonus.status === 'earned' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                        <Star className="w-4 h-4 mr-1" />
                        {bonus.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-white/80">{bonus.description}</p>
                      <p className="text-white/60 text-sm">{bonus.requirement}</p>
                      
                      {bonus.status === 'available' && (
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white/80 text-sm">Progress to Bonus</span>
                            <span className="text-white font-medium">
                              {bonus.currentProgress}/{bonus.targetValue}
                            </span>
                          </div>
                          <div className="w-full bg-white/10 h-3">
                            <div 
                              className="h-3 bg-yellow-500 transition-all"
                              style={{ width: `${Math.min((bonus.currentProgress / bonus.targetValue) * 100, 100)}%` }}
                            />
                          </div>
                          <div className="text-center mt-2">
                            <span className="text-white/60 text-sm">
                              {Math.max(0, bonus.targetValue - bonus.currentProgress)} more needed to earn bonus
                            </span>
                          </div>
                        </div>
                      )}
                      
                      {bonus.status === 'earned' && (
                        <div className="text-center py-4 bg-green-500/10 border border-green-500/20">
                          <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                          <p className="text-green-400 font-medium">Bonus Earned!</p>
                          <p className="text-white/60 text-sm">This bonus will be included in your next payout</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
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
        </Tabs>

        {/* Submission Modal */}
        <Dialog open={showSubmissionModal} onOpenChange={setShowSubmissionModal}>
          <DialogContent className="bg-black border-white/20 text-white">
            <DialogHeader>
              <DialogTitle>Submit Proof</DialogTitle>
              <DialogDescription className="text-white/60">
                Upload or provide proof for "{selectedMetric?.name}"
              </DialogDescription>
            </DialogHeader>
            
            {selectedMetric && (
              <div className="space-y-4">
                <div className="p-4 bg-white/5 border border-white/10">
                  <h4 className="text-white font-medium mb-2">Metric Details</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-white/60">Target:</span>
                      <p className="text-white">{selectedMetric.targetValue} {selectedMetric.unit}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Current:</span>
                      <p className="text-white">{selectedMetric.currentValue} {selectedMetric.unit}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Proof Type:</span>
                      <p className="text-white capitalize">{selectedMetric.proofType?.replace('-', ' ')}</p>
                    </div>
                    <div>
                      <span className="text-white/60">Progress:</span>
                      <p className="text-white">{selectedMetric.progress}%</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Submission Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[
                      { value: "file", label: "File Upload", icon: Upload },
                      { value: "link", label: "Link/URL", icon: Link2 },
                      { value: "gamers-tag", label: "Gamers Tag", icon: Gamepad2 },
                      { value: "manual", label: "Manual Input", icon: Type }
                    ].map(option => (
                      <div 
                        key={option.value}
                        className="p-3 border border-white/20 bg-black/20 hover:border-white/30 cursor-pointer transition-all"
                      >
                        <option.icon className="w-4 h-4 text-blue-400 mb-1" />
                        <div className="text-xs text-white">{option.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Proof Value
                  </label>
                  <Input
                    placeholder="Enter value, upload file, or provide link"
                    className="bg-black/20 border-white/20 text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-white/80 text-sm font-medium mb-2">
                    Additional Notes (Optional)
                  </label>
                  <Textarea
                    placeholder="Provide any additional context or information"
                    className="bg-black/20 border-white/20 text-white"
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setShowSubmissionModal(false)}>
                    Cancel
                  </Button>
                  <Button className="btn-primary">
                    <Upload className="w-4 h-4 mr-2" />
                    Submit Proof
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MemberLayout>
  );
}