import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import AITooltip from "@/components/ui/ai-tooltip";
import { 
  Target,
  Calendar,
  DollarSign,
  Trophy,
  Clock,
  CheckCircle,
  AlertTriangle,
  Upload,
  FileText,
  Activity,
  TrendingUp,
  Eye,
  MessageSquare,
  Filter,
  Search,
  Plus,
  Link2,
  Type,
  Gamepad2,
  Star
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MemberGoalsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<any>(null);

  // Sample member goals data
  const memberStats = [
    {
      title: "Active Goals",
      value: "5",
      change: "2 due soon",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Completed",
      value: "12",
      change: "This quarter",
      icon: CheckCircle,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Total Earned",
      value: "$8,450",
      change: "+$1,200 this month",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      title: "Avg. Progress",
      value: "82%",
      change: "Above target",
      icon: TrendingUp,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    }
  ];

  const memberGoals = [
    {
      id: 1,
      contractId: "CT-000001",
      title: "Stream 100 Hours - Sponsor Partnership",
      description: "Complete 100 hours of streaming for our Logitech sponsorship deal.",
      type: "Sponsorship Deliverable",
      goalPeriod: "Monthly",
      status: "active",
      startDate: "2025-01-01",
      endDate: "2025-01-31",
      daysRemaining: 6,
      progress: 88,
      baseCompensation: 5000,
      currency: "USD",
      myProgress: 88,
      
      performanceMetrics: [
        {
          id: "metric_1",
          name: "Stream Hours",
          targetValue: 100,
          currentValue: 88,
          unit: "hours",
          progress: 88,
          status: "in_progress",
          proofRequired: true,
          proofType: "gamers-tag",
          hasSubmission: true,
          submissionStatus: "approved"
        },
        {
          id: "metric_2",
          name: "Average Viewership",
          targetValue: 1000,
          currentValue: 1250,
          unit: "viewers",
          progress: 125,
          status: "completed",
          proofRequired: true,
          proofType: "manual",
          hasSubmission: true,
          submissionStatus: "pending"
        }
      ],
      
      availableBonuses: [
        {
          id: "bonus_1",
          description: "Bonus for exceeding 110 hours",
          amount: 1000,
          status: "available",
          requirement: "Stream Hours > 110"
        }
      ]
    },
    {
      id: 2,
      contractId: "CT-000002",
      title: "Content Creation - Weekly Uploads",
      description: "Create and upload 5 videos per week with high engagement.",
      type: "Custom Organizational Goal",
      goalPeriod: "Weekly",
      status: "active",
      startDate: "2025-01-20",
      endDate: "2025-01-27",
      daysRemaining: 2,
      progress: 60,
      baseCompensation: 1500,
      currency: "USD",
      myProgress: 60,
      
      performanceMetrics: [
        {
          id: "metric_3",
          name: "Videos Posted",
          targetValue: 5,
          currentValue: 3,
          unit: "videos",
          progress: 60,
          status: "in_progress",
          proofRequired: true,
          proofType: "link",
          hasSubmission: false,
          submissionStatus: null
        },
        {
          id: "metric_4",
          name: "Total Views",
          targetValue: 25000,
          currentValue: 18500,
          unit: "views",
          progress: 74,
          status: "in_progress",
          proofRequired: false,
          proofType: null,
          hasSubmission: false,
          submissionStatus: null
        }
      ],
      
      availableBonuses: []
    },
    {
      id: 3,
      contractId: null,
      title: "Tournament Performance - Q1 2025",
      description: "Achieve top performance in quarterly tournaments.",
      type: "Player Performance",
      goalPeriod: "Quarterly",
      status: "completed",
      startDate: "2025-01-01",
      endDate: "2025-03-31",
      daysRemaining: 65,
      progress: 100,
      baseCompensation: 3000,
      currency: "USD",
      myProgress: 100,
      
      performanceMetrics: [
        {
          id: "metric_5",
          name: "Tournament Wins",
          targetValue: 3,
          currentValue: 3,
          unit: "wins",
          progress: 100,
          status: "completed",
          proofRequired: true,
          proofType: "manual",
          hasSubmission: true,
          submissionStatus: "approved"
        }
      ],
      
      availableBonuses: [
        {
          id: "bonus_2",
          description: "Perfect completion bonus",
          amount: 500,
          status: "earned",
          requirement: "100% completion"
        }
      ]
    }
  ];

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

  const filteredGoals = memberGoals.filter(goal => {
    const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "all" || goal.status === selectedStatus;
    const matchesPeriod = selectedPeriod === "all" || goal.goalPeriod.toLowerCase() === selectedPeriod;
    
    return matchesSearch && matchesStatus && matchesPeriod;
  });

  const openSubmissionModal = (metric: any) => {
    setSelectedMetric(metric);
    setShowSubmissionModal(true);
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <AITooltip 
              context="goal-tracking" 
              userRole="member"
              feature="my-goals"
              trigger="hover"
              size="lg"
            >
              <h1 className="text-3xl font-bold text-white">My Goals - Assigned to Me</h1>
            </AITooltip>
            <p className="text-white/80 mt-2">View and complete goals that have been assigned to you by your manager</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {memberStats.map((stat, index) => (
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

        {/* Filters and Search */}
        <Card className="bg-black border border-white/20">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
                <Input 
                  placeholder="Search by goal title or type..." 
                  className="bg-black/20 border-white/20 text-white pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-3">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Status</option>
                  <option value="active" className="bg-black text-white">Active</option>
                  <option value="completed" className="bg-black text-white">Completed</option>
                  <option value="overdue" className="bg-black text-white">Overdue</option>
                </select>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Periods</option>
                  <option value="daily" className="bg-black text-white">Daily</option>
                  <option value="weekly" className="bg-black text-white">Weekly</option>
                  <option value="monthly" className="bg-black text-white">Monthly</option>
                  <option value="quarterly" className="bg-black text-white">Quarterly</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goals List */}
        <div className="space-y-6">
          {filteredGoals.map((goal) => (
            <Card key={goal.id} className="bg-black border border-white/20">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-white">{goal.title}</h3>
                      {goal.contractId && (
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                          {goal.contractId}
                        </Badge>
                      )}
                      <Badge className={getStatusColor(goal.status)}>
                        <Activity className="w-4 h-4 mr-1" />
                        {goal.status.charAt(0).toUpperCase() + goal.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-white/80 mb-3">{goal.description}</p>
                    <div className="flex items-center space-x-6 text-sm text-white/60">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        {goal.type}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {goal.goalPeriod}
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        ${goal.baseCompensation.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white/60">
                      {goal.daysRemaining > 0 ? `${goal.daysRemaining} days left` : 
                       goal.daysRemaining === 0 ? 'Due today' : 
                       `${Math.abs(goal.daysRemaining)} days overdue`}
                    </div>
                    <div className="text-xs text-white/50">
                      {new Date(goal.endDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Overall Progress */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/80">Overall Progress</span>
                    <span className="text-white font-medium">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 h-3">
                    <div 
                      className={`h-3 transition-all ${
                        goal.progress >= 100 ? 'bg-green-500' : 
                        goal.progress >= 75 ? 'bg-blue-500' : 
                        goal.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(goal.progress, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="space-y-4">
                  <h4 className="text-white font-medium">Performance Metrics</h4>
                  <div className="grid grid-cols-1 gap-4">
                    {goal.performanceMetrics.map((metric) => (
                      <div key={metric.id} className="p-4 bg-white/5 border border-white/10">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h5 className="text-white font-medium">{metric.name}</h5>
                              {metric.hasSubmission && (
                                <Badge className={getSubmissionStatusColor(metric.submissionStatus)}>
                                  {metric.submissionStatus}
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-white/80 text-sm">Progress</span>
                              <span className="text-white text-sm">
                                {metric.currentValue}/{metric.targetValue} {metric.unit}
                              </span>
                            </div>
                            <div className="w-full bg-white/10 h-2">
                              <div 
                                className={`h-2 transition-all ${
                                  metric.progress >= 100 ? 'bg-green-500' : 
                                  metric.progress >= 75 ? 'bg-blue-500' : 
                                  metric.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                }`}
                                style={{ width: `${Math.min(metric.progress, 100)}%` }}
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            {metric.proofRequired && !metric.hasSubmission && (
                              <Button 
                                size="sm" 
                                className="btn-primary"
                                onClick={() => openSubmissionModal(metric)}
                              >
                                <Upload className="w-4 h-4 mr-1" />
                                Submit Proof
                              </Button>
                            )}
                            {metric.proofRequired && metric.hasSubmission && metric.submissionStatus === 'rejected' && (
                              <Button 
                                size="sm" 
                                className="bg-yellow-500 hover:bg-yellow-600 text-black"
                                onClick={() => openSubmissionModal(metric)}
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
                  </div>
                </div>

                {/* Available Bonuses */}
                {goal.availableBonuses.length > 0 && (
                  <div className="mt-6 space-y-4">
                    <h4 className="text-white font-medium">Available Bonuses</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {goal.availableBonuses.map((bonus) => (
                        <div key={bonus.id} className="p-3 bg-yellow-500/10 border border-yellow-500/20">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="text-yellow-400 font-medium">${bonus.amount} Bonus</h5>
                              <p className="text-white/80 text-sm">{bonus.description}</p>
                              <p className="text-white/60 text-xs mt-1">{bonus.requirement}</p>
                            </div>
                            <Badge className={bonus.status === 'earned' ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'}>
                              {bonus.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Goal Actions */}
                <div className="mt-6 pt-4 border-t border-white/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-white/60">
                      <div>Start: {new Date(goal.startDate).toLocaleDateString()}</div>
                      <div>End: {new Date(goal.endDate).toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" className="bg-black/50 border-white/20 text-white">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Comment
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="bg-black/50 border-white/20 text-white"
                        onClick={() => window.location.href = `/member/goals/${goal.id}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredGoals.length === 0 && (
          <Card className="bg-black border border-white/20">
            <CardContent className="text-center py-12">
              <Target className="w-12 h-12 text-white/20 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-white mb-2">No goals found</h3>
              <p className="text-white/60">
                {searchTerm || selectedStatus !== "all" || selectedPeriod !== "all"
                  ? "Try adjusting your filters to see more results."
                  : "You don't have any goals assigned yet."}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Proof Submission Modal */}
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