import { useState } from "react";
import { useLocation, useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  DollarSign,
  Target,
  FileText,
  Clock,
  CheckCircle,
  TrendingUp,
  Award,
  AlertTriangle,
  Activity,
  Zap,
  Building2,
  Shield,
  BarChart3,
  UserCheck,
  Edit,
  Send,
  Receipt,
  Briefcase,
  Users,
  Trophy,
  Star,
  XCircle,
  ChevronRight,
  ExternalLink,
  Download,
  Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileData {
  id: number;
  type: "member" | "brand";
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  avatar: string;
  status: "active" | "inactive" | "on_leave";
  department?: string;
  salary?: string;
  sponsorshipValue?: string;
  contactPerson?: string;
  
  // Stats
  totalEarnings: string;
  goalsCompleted: number;
  attendanceRate: number;
  contractsActive: number;
  
  // Performance
  performanceScore: number;
  lastReview: string;
  nextReview: string;
  
  // Gamers Tag Integration
  gtId: string;
  gamerName: string;
  gtProfile: {
    level: number;
    achievements: number;
    reputation: number;
    verified: boolean;
  };
}

export default function MemberProfile() {
  const [, params] = useRoute("/admin/team/member/:id");
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data - in real app, fetch based on params.id
  const profile: ProfileData = {
    id: parseInt(params?.id || "1"),
    type: params?.id === "4" || params?.id === "5" ? "brand" : "member",
    name: params?.id === "4" ? "Red Bull Gaming" : "Alex Chen",
    role: params?.id === "4" ? "Title Sponsor" : "Team Captain",
    email: params?.id === "4" ? "contact@redbull.com" : "alex@team.com",
    phone: "+1 234-567-8901",
    location: "Los Angeles, CA",
    joinDate: "2024-01-15",
    avatar: params?.id === "4" ? "/brands/redbull.jpg" : "/avatars/alex.jpg",
    status: "active",
    department: params?.id === "4" ? undefined : "Main Roster",
    salary: params?.id === "4" ? undefined : "$5,000/month",
    sponsorshipValue: params?.id === "4" ? "$500,000/year" : undefined,
    contactPerson: params?.id === "4" ? "John Smith" : undefined,
    
    totalEarnings: params?.id === "4" ? "$416,667" : "$45,000",
    goalsCompleted: params?.id === "4" ? 12 : 28,
    attendanceRate: params?.id === "4" ? 100 : 96.5,
    contractsActive: params?.id === "4" ? 3 : 2,
    
    performanceScore: 92,
    lastReview: "2024-12-01",
    nextReview: "2025-03-01",
    
    gtId: "GT123456",
    gamerName: params?.id === "4" ? "RedBullGaming" : "ProPlayer_Alex",
    gtProfile: {
      level: 45,
      achievements: 156,
      reputation: 98,
      verified: true
    }
  };

  const handleQuickAction = (action: string) => {
    toast({
      title: `${action} initiated`,
      description: `Processing ${action.toLowerCase()} for ${profile.name}`,
    });
  };

  return (
    <AdminLayout>
      <div className="min-h-screen p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6 md:p-8">
          <Button
            onClick={() => navigate("/admin/team")}
            variant="ghost"
            className="mb-4 text-white hover:text-gray-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Team
          </Button>

          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
            <Avatar className="w-24 h-24 border-4 border-white/20">
              <AvatarImage src={profile.avatar} />
              <AvatarFallback className="bg-gradient-to-br from-blue-600 to-blue-800 text-white text-2xl">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-2">
                <h1 className="text-3xl font-bold text-white">{profile.name}</h1>
                <div className="flex items-center gap-2">
                  <Badge className={cn(
                    "font-semibold",
                    profile.status === "active" ? "bg-green-600 text-white" :
                    profile.status === "on_leave" ? "bg-yellow-600 text-white" :
                    "bg-gray-600 text-white"
                  )}>
                    {profile.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                  {profile.type === "brand" && (
                    <Badge className="bg-blue-600 text-white">
                      <Building2 className="w-3 h-3 mr-1" />
                      Brand Partner
                    </Badge>
                  )}
                  {profile.gtProfile.verified && (
                    <Badge className="bg-purple-600 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      GT Verified
                    </Badge>
                  )}
                </div>
              </div>

              <p className="text-xl text-gray-300 mb-4">{profile.role}</p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm">Joined {new Date(profile.joinDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => handleQuickAction("Send Message")}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Message
              </Button>
              <Button
                onClick={() => handleQuickAction("Issue Payment")}
                className="bg-green-600 hover:bg-green-700"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Pay Now
              </Button>
              <Button
                onClick={() => navigate(`/admin/team/member/${profile.id}/edit`)}
                variant="outline"
                className="border-gray-600 hover:bg-gray-800"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <DollarSign className="w-8 h-8 text-green-400" />
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              <h3 className="text-sm text-gray-400 mb-1">Total Earnings</h3>
              <p className="text-2xl font-bold text-white">{profile.totalEarnings}</p>
              <p className="text-xs text-gray-500 mt-1">
                {profile.type === "brand" ? "Invested this year" : "Earned to date"}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Target className="w-8 h-8 text-blue-400" />
                <span className="text-sm font-semibold text-blue-400">+15%</span>
              </div>
              <h3 className="text-sm text-gray-400 mb-1">Goals Completed</h3>
              <p className="text-2xl font-bold text-white">{profile.goalsCompleted}</p>
              <Progress value={85} className="mt-2 h-1" />
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Activity className="w-8 h-8 text-purple-400" />
                <Badge className="bg-purple-500/20 text-purple-400">
                  {profile.attendanceRate}%
                </Badge>
              </div>
              <h3 className="text-sm text-gray-400 mb-1">
                {profile.type === "brand" ? "Engagement Rate" : "Attendance Rate"}
              </h3>
              <p className="text-2xl font-bold text-white">{profile.attendanceRate}%</p>
              <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <FileText className="w-8 h-8 text-orange-400" />
                <span className="text-lg font-bold text-orange-400">{profile.contractsActive}</span>
              </div>
              <h3 className="text-sm text-gray-400 mb-1">Active Contracts</h3>
              <p className="text-2xl font-bold text-white">{profile.contractsActive}</p>
              <p className="text-xs text-gray-500 mt-1">
                {profile.type === "brand" ? "Partnership agreements" : "Employment & sponsorships"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Gamers Tag Integration */}
        <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-800/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="w-5 h-5 text-purple-400" />
              Gamers Tag Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">GT ID</p>
                <p className="font-semibold text-white flex items-center gap-2">
                  {profile.gtId}
                  <ExternalLink className="w-3 h-3 text-gray-400 cursor-pointer" />
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Gamer Name</p>
                <p className="font-semibold text-white">{profile.gamerName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Level & Achievements</p>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-white">Lvl {profile.gtProfile.level}</span>
                  <span className="text-gray-400">•</span>
                  <span className="flex items-center gap-1 text-yellow-400">
                    <Trophy className="w-3 h-3" />
                    {profile.gtProfile.achievements}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Reputation Score</p>
                <div className="flex items-center gap-2">
                  <Progress value={profile.gtProfile.reputation} className="flex-1 h-2" />
                  <span className="font-semibold text-white">{profile.gtProfile.reputation}%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-900 p-1 w-full justify-start overflow-x-auto">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gray-800">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="contracts" className="data-[state=active]:bg-gray-800">
              <FileText className="w-4 h-4 mr-2" />
              Contracts
            </TabsTrigger>
            <TabsTrigger value="goals" className="data-[state=active]:bg-gray-800">
              <Target className="w-4 h-4 mr-2" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="attendance" className="data-[state=active]:bg-gray-800">
              <Clock className="w-4 h-4 mr-2" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="payments" className="data-[state=active]:bg-gray-800">
              <DollarSign className="w-4 h-4 mr-2" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="sponsorships" className="data-[state=active]:bg-gray-800">
              <Award className="w-4 h-4 mr-2" />
              Sponsorships
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-gray-800">
              <Activity className="w-4 h-4 mr-2" />
              Activity
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Overview */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Performance Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400">Overall Score</span>
                      <span className="text-2xl font-bold text-white">{profile.performanceScore}%</span>
                    </div>
                    <Progress value={profile.performanceScore} className="h-3" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div>
                      <p className="text-sm text-gray-400">Last Review</p>
                      <p className="font-semibold text-white">{new Date(profile.lastReview).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Next Review</p>
                      <p className="font-semibold text-white">{new Date(profile.nextReview).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Badge className="bg-green-600/20 text-green-400">Exceeds Expectations</Badge>
                    <Badge className="bg-blue-600/20 text-blue-400">Team Player</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Achievements */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Recent Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { icon: Trophy, title: "Tournament MVP", date: "2 weeks ago", color: "text-yellow-400" },
                      { icon: Target, title: "Q4 Goals Exceeded", date: "1 month ago", color: "text-green-400" },
                      { icon: Star, title: "5-Star Performance", date: "2 months ago", color: "text-blue-400" },
                      { icon: Award, title: "Best Team Player", date: "3 months ago", color: "text-purple-400" }
                    ].map((achievement, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-gray-800 rounded">
                        <achievement.icon className={cn("w-5 h-5", achievement.color)} />
                        <div className="flex-1">
                          <p className="font-medium text-white">{achievement.title}</p>
                          <p className="text-xs text-gray-400">{achievement.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Team Associations */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Team Associations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { team: "Main Roster", role: "Team Captain", status: "active", members: 12 },
                    { team: "Content Creators", role: "Streamer", status: "active", members: 8 },
                    { team: "Academy", role: "Mentor", status: "inactive", members: 15 }
                  ].map((team, idx) => (
                    <div key={idx} className="p-4 bg-gray-800 rounded hover:bg-gray-700 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-white">{team.team}</h4>
                        <Badge className={team.status === "active" ? "bg-green-600 text-white" : "bg-gray-600 text-white"}>
                          {team.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-400 mb-1">{team.role}</p>
                      <p className="text-xs text-gray-500">
                        <Users className="w-3 h-3 inline mr-1" />
                        {team.members} members
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Contracts Tab */}
          <TabsContent value="contracts" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Active Contracts</CardTitle>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Contract
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      title: "Player Contract 2025",
                      type: "Employment",
                      value: "$60,000/year",
                      startDate: "2025-01-01",
                      endDate: "2025-12-31",
                      status: "active",
                      progress: 8
                    },
                    {
                      id: 2,
                      title: "Razer Sponsorship",
                      type: "Sponsorship",
                      value: "$25,000",
                      startDate: "2024-06-01",
                      endDate: "2025-05-31",
                      status: "active",
                      progress: 65
                    }
                  ].map((contract) => (
                    <div key={contract.id} className="p-4 bg-gray-800 rounded">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-white">{contract.title}</h4>
                          <p className="text-sm text-gray-400">
                            {contract.type} • {contract.value}
                          </p>
                        </div>
                        <Badge className="bg-green-600 text-white">
                          {contract.status}
                        </Badge>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Contract Period</span>
                          <span className="text-gray-400">{contract.progress}% complete</span>
                        </div>
                        <Progress value={contract.progress} className="h-2" />
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">
                          {new Date(contract.startDate).toLocaleDateString()} - {new Date(contract.endDate).toLocaleDateString()}
                        </span>
                        <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                          View Details
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Assigned Goals</CardTitle>
                <div className="flex gap-2">
                  <Badge className="bg-gray-700 text-gray-300">
                    {profile.goalsCompleted} Completed
                  </Badge>
                  <Badge className="bg-blue-600 text-white">
                    5 In Progress
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      title: "Win Regional Championship",
                      category: "Tournament",
                      deadline: "2025-03-15",
                      progress: 75,
                      reward: "$5,000",
                      status: "in_progress"
                    },
                    {
                      title: "Stream 100 Hours This Quarter",
                      category: "Content",
                      deadline: "2025-03-31",
                      progress: 45,
                      reward: "$2,000",
                      status: "in_progress"
                    },
                    {
                      title: "Achieve 95% Practice Attendance",
                      category: "Training",
                      deadline: "2025-02-28",
                      progress: 92,
                      reward: "$1,000",
                      status: "at_risk"
                    }
                  ].map((goal, idx) => (
                    <div key={idx} className="p-4 bg-gray-800 rounded">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-white">{goal.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <Badge className="bg-gray-700 text-gray-300">{goal.category}</Badge>
                            <span className="text-sm text-gray-400">
                              Due {new Date(goal.deadline).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <Badge className={cn(
                          "text-white",
                          goal.status === "in_progress" ? "bg-blue-600" :
                          goal.status === "at_risk" ? "bg-yellow-600" :
                          "bg-green-600"
                        )}>
                          {goal.reward}
                        </Badge>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Progress</span>
                          <span className={cn(
                            "font-semibold",
                            goal.progress >= 80 ? "text-green-400" :
                            goal.progress >= 50 ? "text-yellow-400" :
                            "text-red-400"
                          )}>
                            {goal.progress}%
                          </span>
                        </div>
                        <Progress value={goal.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attendance Tab */}
          <TabsContent value="attendance" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Attendance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-gray-800 rounded">
                    <p className="text-sm text-gray-400 mb-1">This Month</p>
                    <p className="text-2xl font-bold text-white">98.5%</p>
                    <p className="text-xs text-green-400 mt-1">+2.3% from last month</p>
                  </div>
                  <div className="p-4 bg-gray-800 rounded">
                    <p className="text-sm text-gray-400 mb-1">Total Days Present</p>
                    <p className="text-2xl font-bold text-white">342</p>
                    <p className="text-xs text-gray-500 mt-1">Out of 354 working days</p>
                  </div>
                  <div className="p-4 bg-gray-800 rounded">
                    <p className="text-sm text-gray-400 mb-1">Leaves Remaining</p>
                    <p className="text-2xl font-bold text-white">12</p>
                    <p className="text-xs text-gray-500 mt-1">Annual quota: 21 days</p>
                  </div>
                </div>

                {/* Recent Attendance */}
                <h4 className="font-semibold text-white mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  {[
                    { date: "2025-01-30", checkIn: "09:00 AM", checkOut: "06:30 PM", status: "present" },
                    { date: "2025-01-29", checkIn: "09:15 AM", checkOut: "07:00 PM", status: "present" },
                    { date: "2025-01-28", checkIn: "10:30 AM", checkOut: "06:00 PM", status: "late" },
                    { date: "2025-01-27", checkIn: "-", checkOut: "-", status: "weekend" },
                    { date: "2025-01-26", checkIn: "-", checkOut: "-", status: "weekend" }
                  ].map((day, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-800 rounded">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          day.status === "present" ? "bg-green-400" :
                          day.status === "late" ? "bg-yellow-400" :
                          day.status === "absent" ? "bg-red-400" :
                          "bg-gray-600"
                        )} />
                        <span className="text-white">{day.date}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-400">In: {day.checkIn}</span>
                        <span className="text-gray-400">Out: {day.checkOut}</span>
                        <Badge className={cn(
                          day.status === "present" ? "bg-green-600/20 text-green-400" :
                          day.status === "late" ? "bg-yellow-600/20 text-yellow-400" :
                          day.status === "weekend" ? "bg-gray-600/20 text-gray-400" :
                          "bg-red-600/20 text-red-400"
                        )}>
                          {day.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Payment History</CardTitle>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Issue Payment
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      id: 1,
                      type: "Salary",
                      amount: "$5,000",
                      date: "2025-01-31",
                      status: "completed",
                      method: "Bank Transfer"
                    },
                    {
                      id: 2,
                      type: "Tournament Bonus",
                      amount: "$2,500",
                      date: "2025-01-15",
                      status: "completed",
                      method: "Bank Transfer"
                    },
                    {
                      id: 3,
                      type: "Sponsorship Payout",
                      amount: "$1,000",
                      date: "2025-01-10",
                      status: "completed",
                      method: "Digital Wallet"
                    },
                    {
                      id: 4,
                      type: "Performance Bonus",
                      amount: "$1,500",
                      date: "2025-02-05",
                      status: "pending",
                      method: "Bank Transfer"
                    }
                  ].map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-800 rounded">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "p-2 rounded",
                          payment.status === "completed" ? "bg-green-600/20" : "bg-yellow-600/20"
                        )}>
                          <Receipt className={cn(
                            "w-5 h-5",
                            payment.status === "completed" ? "text-green-400" : "text-yellow-400"
                          )} />
                        </div>
                        <div>
                          <p className="font-medium text-white">{payment.type}</p>
                          <p className="text-sm text-gray-400">
                            {payment.date} • {payment.method}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-white">{payment.amount}</p>
                        <Badge className={cn(
                          payment.status === "completed" ? "bg-green-600/20 text-green-400" : "bg-yellow-600/20 text-yellow-400"
                        )}>
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sponsorships Tab */}
          <TabsContent value="sponsorships" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">
                  {profile.type === "brand" ? "Partnership Details" : "Sponsorship Deals"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.type === "brand" ? (
                    // Brand partnership details
                    <div className="space-y-6">
                      <div className="p-4 bg-gray-800 rounded">
                        <h4 className="font-semibold text-white mb-3">Partnership Overview</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-400">Partnership Type</p>
                            <p className="font-medium text-white">Title Sponsor</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Annual Investment</p>
                            <p className="font-medium text-white">$500,000</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Contract Period</p>
                            <p className="font-medium text-white">Jan 2024 - Dec 2025</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-400">Primary Contact</p>
                            <p className="font-medium text-white">John Smith</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-gray-800 rounded">
                        <h4 className="font-semibold text-white mb-3">Deliverables</h4>
                        <div className="space-y-2">
                          {[
                            { item: "Jersey Logo Placement", status: "active" },
                            { item: "Social Media Campaigns (Monthly)", status: "active" },
                            { item: "Tournament Booth Space", status: "upcoming" },
                            { item: "Player Meet & Greets", status: "completed" }
                          ].map((deliverable, idx) => (
                            <div key={idx} className="flex items-center justify-between">
                              <span className="text-gray-300">{deliverable.item}</span>
                              <Badge className={cn(
                                deliverable.status === "active" ? "bg-green-600/20 text-green-400" :
                                deliverable.status === "upcoming" ? "bg-blue-600/20 text-blue-400" :
                                "bg-gray-600/20 text-gray-400"
                              )}>
                                {deliverable.status}
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Member sponsorship deals
                    <div className="space-y-4">
                      {[
                        {
                          brand: "Razer",
                          type: "Equipment",
                          value: "$25,000/year",
                          status: "active",
                          deliverables: ["Stream with products", "Social posts", "Event appearances"]
                        },
                        {
                          brand: "G FUEL",
                          type: "Energy Drink",
                          value: "$15,000/year",
                          status: "active",
                          deliverables: ["Product placement", "Discount codes", "Monthly content"]
                        }
                      ].map((sponsorship, idx) => (
                        <div key={idx} className="p-4 bg-gray-800 rounded">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-white">{sponsorship.brand}</h4>
                              <p className="text-sm text-gray-400">{sponsorship.type} Sponsorship</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-white">{sponsorship.value}</p>
                              <Badge className="bg-green-600 text-white mt-1">{sponsorship.status}</Badge>
                            </div>
                          </div>
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-300 mb-1">Deliverables:</p>
                            {sponsorship.deliverables.map((item, i) => (
                              <p key={i} className="text-sm text-gray-400 pl-4">• {item}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Activity Tab */}
          <TabsContent value="activity" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      action: "Goal Completed",
                      description: "Achieved 100 hours streaming milestone",
                      time: "2 hours ago",
                      icon: CheckCircle,
                      color: "text-green-400"
                    },
                    {
                      action: "Contract Signed",
                      description: "Renewed player contract for 2025",
                      time: "1 day ago",
                      icon: FileText,
                      color: "text-blue-400"
                    },
                    {
                      action: "Payment Received",
                      description: "Monthly salary payment processed",
                      time: "3 days ago",
                      icon: DollarSign,
                      color: "text-green-400"
                    },
                    {
                      action: "Achievement Unlocked",
                      description: "Tournament MVP Award",
                      time: "1 week ago",
                      icon: Trophy,
                      color: "text-yellow-400"
                    },
                    {
                      action: "Training Completed",
                      description: "Finished advanced tactics workshop",
                      time: "2 weeks ago",
                      icon: CheckCircle,
                      color: "text-purple-400"
                    }
                  ].map((activity, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-gray-800 rounded">
                      <div className={cn("p-2 rounded", 
                        activity.color === "text-green-400" ? "bg-green-600/20" :
                        activity.color === "text-blue-400" ? "bg-blue-600/20" :
                        activity.color === "text-yellow-400" ? "bg-yellow-600/20" :
                        "bg-purple-600/20"
                      )}>
                        <activity.icon className={cn("w-4 h-4", activity.color)} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white">{activity.action}</p>
                        <p className="text-sm text-gray-400">{activity.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}