import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity,
  Calendar,
  Clock,
  Target,
  Upload,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Play,
  Pause,
  BarChart3,
  Trophy,
  Gamepad2,
  Video,
  Users,
  MessageSquare,
  FileText,
  Star,
  Zap
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Type definitions
interface ActivityLog {
  id: number;
  date: string;
  goalTitle: string;
  activityType: string;
  checkInTime?: string;
  checkOutTime?: string;
  duration?: string;
  note?: string;
  proofStatus?: string;
  proofSubmitted?: boolean;
  averageViewers?: number;
  peakViewers?: number;
  gamesPlayed?: number;
  kd?: number;
  earnings?: number;
  details?: any;
  mapsPlayed?: number;
  winRate?: number;
  teamKD?: number;
  contentType?: string;
  rounds?: number;
  wins?: number;
  losses?: number;
  expectedViews?: string;
}

export default function MemberActivityLogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedActivityType, setSelectedActivityType] = useState("all");
  const [selectedGoal, setSelectedGoal] = useState("all");
  const [dateRange, setDateRange] = useState("week");
  const [showActivityModal, setShowActivityModal] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<ActivityLog | null>(null);

  // Activity statistics
  const activityStats = [
    {
      title: "Total Activities",
      value: "127",
      change: "+12 this week",
      icon: Activity,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Goal Activities",
      value: "45",
      change: "8 verified",
      icon: Target,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Total Hours",
      value: "89.5",
      change: "This month",
      icon: Clock,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "Goal completion",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    }
  ];

  // Comprehensive activity log
  const activityLog: ActivityLog[] = [
    {
      id: 1,
      date: "2025-01-25",
      goalTitle: "Stream 100 Hours Goal",
      activityType: "Stream",
      checkInTime: "14:00",
      checkOutTime: "18:30",
      duration: "4h 30m",
      note: "Valorant ranked gameplay, maintained 1200+ viewers throughout",
      proofStatus: "verified",
      proofSubmitted: true,
      averageViewers: 1250,
      peakViewers: 1850,
      gamesPlayed: 8,
      kd: 2.3,
      earnings: 125,
      details: {
        platform: "Twitch",
        game: "Valorant",
        highlights: ["Ace clutch on Bind", "Ranked up to Immortal 2"],
        chatEngagement: "High",
        clips: 3
      }
    },
    {
      id: 2,
      date: "2025-01-25",
      goalTitle: "Content Creation Goal",
      activityType: "VOD Review",
      checkInTime: "10:00",
      checkOutTime: "12:00",
      duration: "2h 0m",
      note: "Analyzing tournament footage for improvement areas",
      proofStatus: "pending",
      proofSubmitted: true,
      details: {
        matchesReviewed: 5,
        notesCreated: 12,
        improvementAreas: ["Crosshair placement", "Utility timing"],
        followUpActions: ["Practice aim trainer", "Watch pro guides"]
      }
    },
    {
      id: 3,
      date: "2025-01-24",
      goalTitle: "Team Performance Goal",
      activityType: "Scrim",
      checkInTime: "19:00",
      checkOutTime: "22:00",
      duration: "3h 0m",
      note: "Team practice against Rising Stars, good coordination",
      proofStatus: "verified",
      proofSubmitted: true,
      mapsPlayed: 3,
      winRate: 67,
      teamKD: 1.8,
      details: {
        opponent: "Rising Stars Esports",
        results: ["13-8 Win", "11-13 Loss", "13-10 Win"],
        mvpRounds: 3,
        stratsCovered: ["Split A execute", "B site retakes", "Anti-eco rounds"]
      }
    },
    {
      id: 4,
      date: "2025-01-24",
      goalTitle: "Sponsorship Deliverable",
      activityType: "Content Creation",
      checkInTime: "16:00",
      checkOutTime: "19:00",
      duration: "3h 0m",
      note: "Recording tutorial video for Logitech mouse settings",
      proofStatus: "approved",
      proofSubmitted: true,
      contentType: "Tutorial Video",
      expectedViews: "50k+",
      details: {
        title: "Pro Mouse Settings Guide",
        description: "Complete guide to optimizing Logitech G Pro X settings",
        editing: "Completed",
        thumbnail: "Created",
        uploadStatus: "Scheduled for tomorrow"
      }
    },
    {
      id: 5,
      date: "2025-01-23",
      goalTitle: "Tournament Preparation",
      activityType: "Solo Practice",
      checkInTime: "13:00",
      checkOutTime: "16:30",
      duration: "3h 30m",
      note: "Aim training and map knowledge practice",
      proofStatus: "verified",
      proofSubmitted: false,
      details: {
        aimTraining: "1h 30m",
        mapReview: "1h 0m",
        deathmatch: "1h 0m",
        aimScore: 145000,
        improvement: "+5% from last session"
      }
    },
    {
      id: 6,
      date: "2025-01-23",
      goalTitle: "Community Engagement",
      activityType: "Social Media",
      checkInTime: "20:00",
      checkOutTime: "21:00",
      duration: "1h 0m",
      note: "Twitter engagement, Discord community interaction",
      proofStatus: "pending",
      proofSubmitted: true,
      details: {
        tweets: 5,
        retweets: 12,
        discordMessages: 45,
        communityQuestions: 8,
        engagement: "High"
      }
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'Stream': return <Video className="w-5 h-5 text-red-400" />;
      case 'Scrim': return <Users className="w-5 h-5 text-blue-400" />;
      case 'VOD Review': return <Eye className="w-5 h-5 text-purple-400" />;
      case 'Content Creation': return <FileText className="w-5 h-5 text-green-400" />;
      case 'Solo Practice': return <Target className="w-5 h-5 text-yellow-400" />;
      case 'Social Media': return <MessageSquare className="w-5 h-5 text-cyan-400" />;
      default: return <Activity className="w-5 h-5 text-white" />;
    }
  };

  const getProofStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'approved': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'rejected': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-white/10 text-gray-400 border-white/20';
    }
  };

  const openActivityDetails = (activity: ActivityLog) => {
    setSelectedActivity(activity);
    setShowActivityModal(true);
  };

  const filteredActivities = activityLog.filter(activity => {
    const matchesSearch = activity.goalTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.activityType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (activity.note?.toLowerCase().includes(searchTerm.toLowerCase()) || false);
    const matchesType = selectedActivityType === "all" || activity.activityType === selectedActivityType;
    const matchesGoal = selectedGoal === "all" || activity.goalTitle === selectedGoal;
    
    return matchesSearch && matchesType && matchesGoal;
  });

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center">
              <Activity className="w-8 h-8 mr-3 text-purple-400" />
              My Activity Log
            </h1>
            <p className="text-white/80 mt-2">Comprehensive tracking of all your goal-related activities</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline" className="bg-black/50 border-white/20 text-white">
              <Download className="w-4 h-4 mr-2" />
              Export Log
            </Button>
          </div>
        </div>

        {/* Activity Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {activityStats.map((stat, index) => (
            <Card key={index} className="bg-black border border-white/20 hover:border-white/30 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/60 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-white/50 text-sm mt-1">{stat.change}</p>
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
                  placeholder="Search activities, goals, or notes..." 
                  className="bg-black/20 border-white/20 text-white pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center space-x-3">
                <select
                  value={selectedActivityType}
                  onChange={(e) => setSelectedActivityType(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Activities</option>
                  <option value="Stream" className="bg-black text-white">Stream</option>
                  <option value="Scrim" className="bg-black text-white">Scrim</option>
                  <option value="VOD Review" className="bg-black text-white">VOD Review</option>
                  <option value="Content Creation" className="bg-black text-white">Content Creation</option>
                  <option value="Solo Practice" className="bg-black text-white">Solo Practice</option>
                  <option value="Social Media" className="bg-black text-white">Social Media</option>
                </select>
                <select
                  value={selectedGoal}
                  onChange={(e) => setSelectedGoal(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="all" className="bg-black text-white">All Goals</option>
                  <option value="Stream 100 Hours Goal" className="bg-black text-white">Stream 100 Hours</option>
                  <option value="Content Creation Goal" className="bg-black text-white">Content Creation</option>
                  <option value="Team Performance Goal" className="bg-black text-white">Team Performance</option>
                  <option value="Tournament Preparation" className="bg-black text-white">Tournament Prep</option>
                </select>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="bg-black/20 border border-white/20 text-white px-3 py-2"
                >
                  <option value="week" className="bg-black text-white">This Week</option>
                  <option value="month" className="bg-black text-white">This Month</option>
                  <option value="quarter" className="bg-black text-white">This Quarter</option>
                  <option value="all" className="bg-black text-white">All Time</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card className="bg-black border border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredActivities.map((activity) => (
                <div key={activity.id} className="p-6 bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-12 h-12 bg-white/10 border border-white/20 flex items-center justify-center">
                        {getActivityIcon(activity.activityType)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-white">{activity.activityType}</h3>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                            {activity.goalTitle}
                          </Badge>
                          {activity.proofSubmitted && (
                            <Badge className={getProofStatusColor(activity.proofStatus || 'pending')}>
                              {activity.proofStatus || 'pending'}
                            </Badge>
                          )}
                          {activity.earnings && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                              {activity.earnings}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-3">
                          <div>
                            <span className="text-white/60 text-sm">Date:</span>
                            <p className="text-white">{new Date(activity.date).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Check-in:</span>
                            <p className="text-white">{activity.checkInTime}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Check-out:</span>
                            <p className="text-white">{activity.checkOutTime}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Duration:</span>
                            <p className="text-white font-medium">{activity.duration}</p>
                          </div>
                          <div>
                            <span className="text-white/60 text-sm">Status:</span>
                            <div className="flex items-center space-x-2">
                              {activity.proofSubmitted ? (
                                <CheckCircle className="w-4 h-4 text-green-400" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-400" />
                              )}
                              <span className="text-white text-sm">
                                {activity.proofSubmitted ? 'Submitted' : 'Not Submitted'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-white/80 mb-3">{activity.note}</p>

                        {/* Activity-specific metrics */}
                        {activity.activityType === 'Stream' && (
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <span className="text-white/60">Avg Viewers:</span>
                              <p className="text-cyan-400 font-medium">{activity.averageViewers}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Peak Viewers:</span>
                              <p className="text-cyan-400 font-medium">{activity.peakViewers}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Games:</span>
                              <p className="text-white">{activity.gamesPlayed}</p>
                            </div>
                            <div>
                              <span className="text-white/60">K/D:</span>
                              <p className="text-white">{activity.kd}</p>
                            </div>
                          </div>
                        )}

                        {activity.activityType === 'Scrim' && (
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-white/60">Maps:</span>
                              <p className="text-white">{activity.mapsPlayed} maps</p>
                            </div>
                            <div>
                              <span className="text-white/60">Win Rate:</span>
                              <p className="text-green-400 font-medium">{activity.winRate}</p>
                            </div>
                            <div>
                              <span className="text-white/60">Team K/D:</span>
                              <p className="text-white">{activity.teamKD}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="bg-black/50 border-white/20 text-white"
                        onClick={() => openActivityDetails(activity)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Details
                      </Button>
                      {!activity.proofSubmitted && (
                        <Button size="sm" className="btn-primary">
                          <Upload className="w-4 h-4 mr-1" />
                          Submit Proof
                        </Button>
                      )}
                      {activity.proofStatus === 'pending' && (
                        <Button size="sm" variant="outline" className="bg-black/50 border-white/20 text-white">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredActivities.length === 0 && (
              <div className="text-center py-12">
                <Activity className="w-12 h-12 text-white/20 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No activities found</h3>
                <p className="text-white/60">
                  {searchTerm || selectedActivityType !== "all" || selectedGoal !== "all"
                    ? "Try adjusting your filters to see more results."
                    : "Start logging your activities to track your progress."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Activity Details Modal */}
        <Dialog open={showActivityModal} onOpenChange={setShowActivityModal}>
          <DialogContent className="bg-black border-white/20 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-3">
                {selectedActivity && getActivityIcon(selectedActivity.activityType)}
                <span>{selectedActivity?.activityType} Details</span>
              </DialogTitle>
              <DialogDescription className="text-white/60">
                Comprehensive activity information and metrics
              </DialogDescription>
            </DialogHeader>
            
            {selectedActivity && (
              <div className="space-y-6">
                {/* Stream Activity Card */}
                {selectedActivity.activityType === 'Stream' && (
                  <div className="bg-gray-900 border border-gray-800 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-red-500/20 flex items-center justify-center">
                          <Video className="w-5 h-5 text-red-400" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">Stream</h3>
                          <p className="text-sm text-gray-400">{selectedActivity.goalTitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">verified</Badge>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">{selectedActivity.earnings || '$125'}</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-gray-400 text-sm">Date:</p>
                        <p className="text-white font-medium">{new Date(selectedActivity.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Check-in:</p>
                        <p className="text-white font-medium">{selectedActivity.checkInTime}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Check-out:</p>
                        <p className="text-white font-medium">{selectedActivity.checkOutTime}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Duration:</p>
                        <p className="text-white font-medium">{selectedActivity.duration}</p>
                      </div>
                    </div>
                    
                    <div className="text-gray-300 mb-4">
                      {selectedActivity.note}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-800">
                      <div>
                        <p className="text-gray-400 text-sm">Avg Viewers:</p>
                        <p className="text-white font-medium text-lg">{selectedActivity.averageViewers?.toLocaleString() || '1250'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Peak Viewers:</p>
                        <p className="text-white font-medium text-lg">{selectedActivity.peakViewers?.toLocaleString() || '1850'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Games:</p>
                        <p className="text-white font-medium text-lg">{selectedActivity.gamesPlayed || '8'}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">K/D:</p>
                        <p className="text-green-400 font-medium text-lg">{selectedActivity.kd || '2.3'}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* VOD Review Activity Card */}
                {selectedActivity.activityType === 'VOD Review' && (
                  <div className="bg-gray-900 border border-gray-800 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-purple-500/20 flex items-center justify-center">
                          <Eye className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">VOD Review</h3>
                          <p className="text-sm text-gray-400">{selectedActivity.goalTitle}</p>
                        </div>
                      </div>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">pending</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div>
                        <p className="text-gray-400 text-sm">Date:</p>
                        <p className="text-white font-medium">{new Date(selectedActivity.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Check-in:</p>
                        <p className="text-white font-medium">{selectedActivity.checkInTime}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Check-out:</p>
                        <p className="text-white font-medium">{selectedActivity.checkOutTime}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Duration:</p>
                        <p className="text-white font-medium">{selectedActivity.duration}</p>
                      </div>
                    </div>
                    
                    <div className="text-gray-300">
                      {selectedActivity.note}
                    </div>
                  </div>
                )}

                {/* Default Activity Card for other types */}
                {selectedActivity.activityType !== 'Stream' && selectedActivity.activityType !== 'VOD Review' && (
                  <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white text-lg">Activity Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-gray-400 text-sm">Goal:</span>
                        <p className="text-white font-medium">{selectedActivity.goalTitle}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Type:</span>
                        <p className="text-white font-medium">{selectedActivity.activityType}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Date:</span>
                        <p className="text-white font-medium">{new Date(selectedActivity.date).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-400 text-sm">Duration:</span>
                        <p className="text-white font-medium">{selectedActivity.duration}</p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Detailed Metrics */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Detailed Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <span className="text-white/60 text-sm">Notes:</span>
                        <p className="text-white">{selectedActivity.note}</p>
                      </div>
                      
                      {selectedActivity.details && (
                        <div>
                          <span className="text-white/60 text-sm">Additional Details:</span>
                          <div className="mt-2 space-y-2">
                            {Object.entries(selectedActivity.details).map(([key, value]) => (
                              <div key={key} className="flex justify-between p-2 bg-white/5 border border-white/10">
                                <span className="text-white/80 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                <span className="text-white font-medium">
                                  {Array.isArray(value) ? value.join(', ') : String(value)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Proof Status */}
                <Card className="bg-black/20 border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Proof Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Badge className={getProofStatusColor(selectedActivity.proofStatus || 'pending')}>
                          {selectedActivity.proofStatus || 'pending'}
                        </Badge>
                        <span className="text-white">
                          {selectedActivity.proofSubmitted ? 'Proof submitted' : 'No proof submitted'}
                        </span>
                      </div>
                      {!selectedActivity.proofSubmitted && (
                        <Button size="sm" className="btn-primary">
                          <Upload className="w-4 h-4 mr-2" />
                          Submit Proof
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setShowActivityModal(false)}>
                    Close
                  </Button>
                  <Button variant="outline" className="bg-black/50 border-white/20 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Export Activity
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