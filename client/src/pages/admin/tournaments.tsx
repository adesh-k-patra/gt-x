import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { 
  Trophy, 
  Calendar, 
  Users, 
  DollarSign, 
  Globe,
  Gamepad2,
  Plus,
  Edit,
  Eye,
  Clock,
  MapPin,
  Award,
  TrendingUp,
  Star,
  Zap,
  Shield,
  ChevronRight,
  MoreHorizontal,
  Share2,
  Copy,
  CheckCircle,
  XCircle,
  AlertCircle,
  Twitch,
  Youtube,
  Flag,
  Target,
  Swords,
  Crown,
  Medal,
  Timer,
  Users2,
  BarChart3
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function TournamentsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTournament, setSelectedTournament] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("upcoming");
  
  // Tournament Stats
  const tournamentStats = [
    {
      title: "Active Tournaments",
      value: "8",
      change: "+3 this month",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30"
    },
    {
      title: "Total Participants",
      value: "342",
      change: "+82 new",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Prize Pool",
      value: "$125,000",
      change: "+$35k this quarter",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30"
    },
    {
      title: "Avg Viewership",
      value: "15.2k",
      change: "+28%",
      icon: Eye,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    }
  ];

  // Tournament List
  const tournaments = {
    upcoming: [
      {
        id: "T001",
        name: "GT Championship 2025",
        game: "Valorant",
        format: "5v5 Elimination",
        startDate: "2025-02-15",
        endDate: "2025-02-20",
        status: "registration",
        prizePool: 50000,
        teams: 16,
        registeredTeams: 12,
        region: "Global",
        platform: "PC",
        organizer: "GT Esports",
        streamPlatform: ["Twitch", "Youtube"],
        entryFee: 500,
        badges: ["Premier", "Sponsored"]
      },
      {
        id: "T002",
        name: "Spring Split Qualifiers",
        game: "CS2",
        format: "Single Elimination",
        startDate: "2025-02-10",
        endDate: "2025-02-12",
        status: "preparation",
        prizePool: 25000,
        teams: 32,
        registeredTeams: 28,
        region: "NA East",
        platform: "PC",
        organizer: "GT Esports",
        streamPlatform: ["Twitch"],
        entryFee: 250,
        badges: ["Qualifier"]
      }
    ],
    active: [
      {
        id: "T003",
        name: "Weekly Showdown #42",
        game: "Rocket League",
        format: "3v3 Round Robin",
        startDate: "2025-01-25",
        endDate: "2025-01-28",
        status: "live",
        prizePool: 10000,
        teams: 8,
        registeredTeams: 8,
        region: "EU West",
        platform: "Cross-Platform",
        organizer: "GT Esports",
        streamPlatform: ["Twitch", "Youtube"],
        currentMatch: "Team Alpha vs Team Beta",
        viewerCount: 8500,
        badges: ["Live", "Weekly"]
      }
    ],
    completed: [
      {
        id: "T004",
        name: "Winter Major 2024",
        game: "Valorant",
        format: "Double Elimination",
        startDate: "2024-12-15",
        endDate: "2024-12-20",
        status: "completed",
        prizePool: 75000,
        teams: 24,
        winner: "Team GT Red",
        runnerUp: "Cloud Strikers",
        region: "Global",
        platform: "PC",
        peakViewers: 45000,
        totalViews: 280000,
        badges: ["Major", "Completed"]
      }
    ]
  };

  // Prize Distribution
  const prizeDistribution = [
    { position: "1st Place", percentage: 40, amount: 20000, fill: "#FFD700" },
    { position: "2nd Place", percentage: 25, amount: 12500, fill: "#C0C0C0" },
    { position: "3rd Place", percentage: 15, amount: 7500, fill: "#CD7F32" },
    { position: "4th Place", percentage: 10, amount: 5000, fill: "#8B5CF6" },
    { position: "5th-8th", percentage: 10, amount: 5000, fill: "#3B82F6" }
  ];

  // Viewership Analytics
  const viewershipData = [
    { time: "00:00", viewers: 2500 },
    { time: "04:00", viewers: 3200 },
    { time: "08:00", viewers: 5800 },
    { time: "12:00", viewers: 12000 },
    { time: "16:00", viewers: 18500 },
    { time: "20:00", viewers: 15000 },
    { time: "23:00", viewers: 8000 }
  ];

  // Game Distribution
  const gameDistribution = [
    { game: "Valorant", tournaments: 12, fill: "#FF4655" },
    { game: "CS2", tournaments: 8, fill: "#DE9B35" },
    { game: "Rocket League", tournaments: 6, fill: "#0C88FC" },
    { game: "League of Legends", tournaments: 5, fill: "#C28F2C" },
    { game: "Overwatch 2", tournaments: 4, fill: "#F99E1A" }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "registration":
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Registration Open</Badge>;
      case "preparation":
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Preparation</Badge>;
      case "live":
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">LIVE</Badge>;
      case "completed":
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>;
      default:
        return null;
    }
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "twitch":
        return <Twitch className="w-4 h-4 text-blue-400" />;
      case "youtube":
        return <Youtube className="w-4 h-4 text-red-400" />;
      default:
        return <Globe className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Tournament Management
            </h1>
            <p className="text-gray-400">
              Create and manage esports tournaments and events
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="glass hover-glow"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
            
            <Button
              variant="outline"
              className="glass hover-glow"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
            
            <Button
              className="bg-red-500 hover:bg-red-600 text-white hover-lift"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Tournament
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tournamentStats.map((stat, index) => (
            <Card 
              key={index} 
              className={`glass-card ${stat.borderColor} card-hover group`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 ${stat.bgColor} rounded-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge className="bg-white/10 text-white/80 border-white/20">
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-gray-400">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tournament Tabs */}
        <Card className="glass-card card-hover">
          <CardHeader>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 bg-white/5">
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-red-500/20">
                  Upcoming ({tournaments.upcoming.length})
                </TabsTrigger>
                <TabsTrigger value="active" className="data-[state=active]:bg-red-500/20">
                  Active ({tournaments.active.length})
                </TabsTrigger>
                <TabsTrigger value="completed" className="data-[state=active]:bg-red-500/20">
                  Completed ({tournaments.completed.length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab}>
              <TabsContent value="upcoming" className="space-y-4">
                {tournaments.upcoming.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all cursor-pointer group"
                    onClick={() => setSelectedTournament(tournament)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-yellow-500/10 rounded-lg group-hover:scale-110 transition-transform">
                          <Trophy className="w-8 h-8 text-yellow-400" />
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-white">{tournament.name}</h3>
                            {tournament.badges.map((badge, idx) => (
                              <Badge key={idx} className="bg-red-500/20 text-red-400 border-red-500/30">
                                {badge}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-400 mb-3">
                            <span className="flex items-center gap-1">
                              <Gamepad2 className="w-4 h-4" />
                              {tournament.game}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {tournament.registeredTeams}/{tournament.teams} Teams
                            </span>
                            <span className="flex items-center gap-1">
                              <Globe className="w-4 h-4" />
                              {tournament.region}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {tournament.startDate}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400">Prize Pool:</span>
                              <span className="text-2xl font-bold text-green-400">
                                ${tournament.prizePool.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              {tournament.streamPlatform.map((platform, idx) => (
                                <div key={idx}>{getPlatformIcon(platform)}</div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-3">
                        {getStatusBadge(tournament.status)}
                        
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="hover-scale"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Edit action
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="hover-scale"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Share action
                            }}
                          >
                            <Share2 className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="hover-scale"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="active" className="space-y-4">
                {tournaments.active.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="p-6 bg-white/5 border border-red-500/30 rounded-lg hover:bg-white/10 transition-all cursor-pointer group relative overflow-hidden"
                  >
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-red-500 text-white animate-pulse">
                        LIVE
                      </Badge>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-500/10 rounded-lg">
                        <Trophy className="w-8 h-8 text-red-400" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-gray-400 text-sm">Current Match</p>
                            <p className="text-white font-medium">{tournament.currentMatch}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Live Viewers</p>
                            <p className="text-white font-medium flex items-center gap-2">
                              <Eye className="w-4 h-4 text-red-400" />
                              {tournament.viewerCount?.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Gamepad2 className="w-4 h-4" />
                              {tournament.game}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {tournament.teams} Teams
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              ${tournament.prizePool.toLocaleString()}
                            </span>
                          </div>
                          
                          <Button className="bg-red-500 hover:bg-red-600 text-white">
                            <Eye className="w-4 h-4 mr-2" />
                            Watch Live
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                {tournaments.completed.map((tournament) => (
                  <div
                    key={tournament.id}
                    className="p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-green-500/10 rounded-lg">
                          <Trophy className="w-8 h-8 text-green-400" />
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
                          
                          <div className="flex items-center gap-6 mb-3">
                            <div>
                              <p className="text-gray-400 text-sm">Champion</p>
                              <p className="text-white font-medium flex items-center gap-2">
                                <Crown className="w-4 h-4 text-yellow-400" />
                                {tournament.winner}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-400 text-sm">Runner-up</p>
                              <p className="text-white font-medium flex items-center gap-2">
                                <Medal className="w-4 h-4 text-gray-400" />
                                {tournament.runnerUp}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-6 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              Peak: {tournament.peakViewers?.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              Total: {tournament.totalViews?.toLocaleString()} views
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {tournament.endDate}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        {getStatusBadge(tournament.status)}
                        <Button
                          size="sm"
                          variant="outline"
                          className="glass hover-glow"
                        >
                          View Report
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Viewership Analytics */}
          <div className="lg:col-span-2">
            <Card className="glass-card card-hover">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Eye className="w-5 h-5 mr-2 text-blue-400" />
                  Viewership Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={viewershipData}>
                      <defs>
                        <linearGradient id="viewerGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                          border: '1px solid #333',
                          borderRadius: '0px'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="viewers" 
                        stroke="#8B5CF6" 
                        strokeWidth={2}
                        fill="url(#viewerGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">18.5k</p>
                    <p className="text-sm text-gray-400">Peak Viewers</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">2.5h</p>
                    <p className="text-sm text-gray-400">Avg Watch Time</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">92%</p>
                    <p className="text-sm text-gray-400">Engagement Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Game Distribution */}
          <div>
            <Card className="glass-card card-hover">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Gamepad2 className="w-5 h-5 mr-2 text-blue-400" />
                  Game Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={gameDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="tournaments"
                      >
                        {gameDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                          border: '1px solid #333',
                          borderRadius: '0px'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2 mt-4">
                  {gameDistribution.map((game, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-white/5 rounded transition-colors">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: game.fill }}
                        />
                        <span className="text-gray-400">{game.game}</span>
                      </div>
                      <span className="text-white font-medium">{game.tournaments}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Prize Distribution */}
        <Card className="glass-card card-hover">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-400" />
              Prize Pool Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {prizeDistribution.map((prize, index) => (
                <div
                  key={index}
                  className="p-4 bg-white/5 rounded-lg text-center hover:bg-white/10 transition-colors group"
                  style={{ borderTop: `4px solid ${prize.fill}` }}
                >
                  <div className="mb-3">
                    {index === 0 && <Crown className="w-8 h-8 mx-auto text-yellow-400" />}
                    {index === 1 && <Medal className="w-8 h-8 mx-auto text-gray-400" />}
                    {index === 2 && <Award className="w-8 h-8 mx-auto text-orange-400" />}
                    {index > 2 && <Trophy className="w-8 h-8 mx-auto text-blue-400" />}
                  </div>
                  <h4 className="text-white font-bold mb-1">{prize.position}</h4>
                  <p className="text-2xl font-bold text-white mb-1">
                    ${prize.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-400">{prize.percentage}% of pool</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Create Tournament Modal */}
        <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
          <DialogContent className="glass-card border border-white/10 bg-gray-900 backdrop-blur-xl max-w-2xl">
            <DialogHeader className="relative">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent flex items-center">
                <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
                Create New Tournament
              </DialogTitle>
              <DialogDescription className="text-gray-400 mt-2">
                Set up a new esports tournament or event
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Tournament Name</label>
                  <Input
                    placeholder="e.g., Summer Championship 2025"
                    className="glass"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Game</label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select game" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="valorant">Valorant</SelectItem>
                      <SelectItem value="cs2">CS2</SelectItem>
                      <SelectItem value="rocket-league">Rocket League</SelectItem>
                      <SelectItem value="lol">League of Legends</SelectItem>
                      <SelectItem value="overwatch">Overwatch 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Format</label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single-elim">Single Elimination</SelectItem>
                      <SelectItem value="double-elim">Double Elimination</SelectItem>
                      <SelectItem value="round-robin">Round Robin</SelectItem>
                      <SelectItem value="swiss">Swiss System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Team Size</label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1v1">1v1</SelectItem>
                      <SelectItem value="2v2">2v2</SelectItem>
                      <SelectItem value="3v3">3v3</SelectItem>
                      <SelectItem value="5v5">5v5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Start Date</label>
                  <Input
                    type="date"
                    className="glass"
                  />
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">End Date</label>
                  <Input
                    type="date"
                    className="glass"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Prize Pool</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="0"
                      className="pl-10 glass"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Entry Fee</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="number"
                      placeholder="0"
                      className="pl-10 glass"
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Description</label>
                <Textarea
                  placeholder="Describe the tournament rules, requirements, and other details..."
                  className="glass min-h-[100px]"
                />
              </div>
              
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Streaming Platforms</label>
                <div className="flex gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <Twitch className="w-5 h-5 text-blue-400" />
                    <span>Twitch</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <Youtube className="w-5 h-5 text-red-400" />
                    <span>YouTube</span>
                  </label>
                </div>
              </div>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="glass flex-1"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-red-500 hover:bg-red-600 text-white flex-1"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Tournament
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}