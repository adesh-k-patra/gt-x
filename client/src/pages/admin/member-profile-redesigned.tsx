import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogBody } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useRoute } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, 
  Edit, 
  Mail, 
  Calendar, 
  DollarSign, 
  Clock, 
  FileText, 
  TrendingUp,
  User,
  Users,
  Shield,
  Award,
  Target,
  FileSignature,
  Activity,
  Zap,
  Trophy,
  Star,
  ChevronRight,
  ExternalLink,
  Download,
  CheckCircle,
  XCircle,
  AlertCircle,
  Gamepad2,
  Twitch,
  Youtube,
  Twitter,
  Instagram,
  MoreVertical,
  Briefcase,
  MapPin,
  Phone,
  Globe,
  BarChart3,
  PieChart,
  Flame,
  Sparkles,
  Crown,
  Medal,
  Swords,
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  Send,
  ArrowUpRight,
  ArrowDownRight,
  TrendingDown,
  Wallet,
  CreditCard,
  Receipt,
  FileCheck,
  UserCheck,
  ShieldCheck,
  BadgeCheck,
  CircleDollarSign,
  Banknote,
  Coins,
  PiggyBank,
  Landmark,
  Calculator,
  Plus,
  Eye,
  Timer,
  Crosshair,
  Headphones,
  Wifi,
  WifiOff,
  Gem,
  Sword,
  ShieldAlert,
  FilePlus,
  FolderOpen,
  Link2,
  FileVideo,
  Image as ImageIcon,
  FileX,
  ArrowDownLeft,
  Gift,
  RefreshCw,
  Building,
  Smartphone
} from "lucide-react";
import { Link } from "wouter";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart as RePieChart,
  Pie,
  Cell,
  ComposedChart,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";

interface MemberProfile {
  id: number;
  gtId: string;
  gamerName: string;
  realName: string;
  email: string;
  role: string;
  payType: "salary" | "hourly" | "contract";
  payRate: number;
  status: "active" | "inactive" | "archived";
  joinedDate: string;
  profileImage?: string;
  bannerImage?: string;
  profileTitle: string;
  activeDays: number;
  lastActive: string;
  bio?: string;
  achievements?: number;
  winRate?: number;
  averageKD?: number;
  totalEarnings?: number;
  monthlyGrowth?: number;
  performanceScore?: number;
  teamRank?: number;
  totalMatches?: number;
  hoursPlayed?: number;
  socialLinks?: {
    twitch?: string;
    youtube?: string;
    twitter?: string;
    instagram?: string;
  };
  location?: string;
  phone?: string;
  website?: string;
}

export default function MemberProfileRedesigned() {
  const [match, params] = useRoute("/admin/team/:id");
  const memberId = match ? params?.id : undefined;
  const [activeTimeRange, setActiveTimeRange] = useState('month');
  const [hoveredStat, setHoveredStat] = useState<string | null>(null);
  const { toast } = useToast();

  // Modal states
  const [assignGoalModal, setAssignGoalModal] = useState(false);
  const [verifyGoalModal, setVerifyGoalModal] = useState(false);
  const [issuePayrollModal, setIssuePayrollModal] = useState(false);
  const [uploadContractModal, setUploadContractModal] = useState(false);
  const [attendanceApprovalModal, setAttendanceApprovalModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<any>(null);
  const [selectedContract, setSelectedContract] = useState<any>(null);
  const [viewGoalModal, setViewGoalModal] = useState(false);
  const [viewContractModal, setViewContractModal] = useState(false);
  const [uploadFileType, setUploadFileType] = useState<'pdf' | 'image' | 'video' | 'link'>('pdf');
  const [viewTransactionsModal, setViewTransactionsModal] = useState(false);
  const [newTransactionModal, setNewTransactionModal] = useState(false);
  const [payoutModal, setPayoutModal] = useState(false);

  // Enhanced member data
  const member: MemberProfile = {
    id: 1,
    gtId: "GT#42891",
    gamerName: "ProGamer_Alex",
    realName: "Alex Chen",
    email: "alex.chen@example.com",
    role: "Pro Player",
    payType: "salary",
    payRate: 3200,
    status: "active",
    joinedDate: "2024-01-15",
    profileTitle: "Pro Valorant Player",
    activeDays: 247,
    lastActive: "2 hours ago",
    bio: "Professional Valorant player specializing in Duelist agents. Former CS:GO semi-pro with 5+ years of competitive experience. Known for aggressive playstyle and clutch performances.",
    achievements: 24,
    winRate: 67.8,
    averageKD: 1.42,
    totalEarnings: 47850,
    monthlyGrowth: 12.5,
    performanceScore: 92,
    teamRank: 3,
    totalMatches: 842,
    hoursPlayed: 1247,
    location: "Los Angeles, CA",
    phone: "+1 (555) 123-4567",
    website: "alexchen.gg",
    socialLinks: {
      twitch: "progamer_alex",
      youtube: "AlexGaming",
      twitter: "@alex_progamer",
      instagram: "alex.chen.gaming"
    }
  };

  // Enhanced performance data
  const performanceData = [
    { month: "Jan", winRate: 62, kd: 1.25, earnings: 3200, matches: 120, avgDamage: 156 },
    { month: "Feb", winRate: 64, kd: 1.30, earnings: 3700, matches: 135, avgDamage: 162 },
    { month: "Mar", winRate: 65, kd: 1.35, earnings: 4200, matches: 142, avgDamage: 168 },
    { month: "Apr", winRate: 66, kd: 1.38, earnings: 4500, matches: 138, avgDamage: 171 },
    { month: "May", winRate: 68, kd: 1.40, earnings: 4800, matches: 145, avgDamage: 175 },
    { month: "Jun", winRate: 67.8, kd: 1.42, earnings: 5200, matches: 162, avgDamage: 178 }
  ];

  // Earnings breakdown data
  const earningsBreakdown = [
    { name: "Salary", value: 19200, percentage: 40, color: "#EF4444" },
    { name: "Tournament", value: 15300, percentage: 32, color: "#3B82F6" },
    { name: "Sponsorships", value: 8100, percentage: 17, color: "#10B981" },
    { name: "Content", value: 5250, percentage: 11, color: "#F59E0B" }
  ];

  // Recent matches data
  const recentMatches = [
    { id: 1, map: "Haven", result: "W", score: "13-7", kd: 1.85, agent: "Jett", date: "2h ago" },
    { id: 2, map: "Ascent", result: "L", score: "11-13", kd: 1.12, agent: "Reyna", date: "5h ago" },
    { id: 3, map: "Bind", result: "W", score: "13-9", kd: 1.67, agent: "Phoenix", date: "8h ago" },
    { id: 4, map: "Split", result: "W", score: "13-5", kd: 2.20, agent: "Jett", date: "1d ago" },
    { id: 5, map: "Icebox", result: "W", score: "13-10", kd: 1.33, agent: "Reyna", date: "1d ago" }
  ];

  // Radar chart data for skills
  const skillsData = [
    { skill: "Aim", A: 95, fullMark: 100 },
    { skill: "Game Sense", A: 88, fullMark: 100 },
    { skill: "Communication", A: 92, fullMark: 100 },
    { skill: "Teamwork", A: 85, fullMark: 100 },
    { skill: "Clutch", A: 90, fullMark: 100 },
    { skill: "Strategy", A: 82, fullMark: 100 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-yellow-500';
      case 'archived': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const socialIcons = {
    twitch: Twitch,
    youtube: Youtube,
    twitter: Twitter,
    instagram: Instagram
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-900">
        {/* Hero Section with Animated Background */}
        <div className="relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20" />
            <div className="absolute inset-0 bg-grid-white/[0.02] animate-grid-flow" />
            
            {/* Floating Particles */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
            
            {/* Gradient Lines */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-gradient-x" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-gradient-x" style={{ animationDelay: '3s' }} />
            </div>
          </div>

          {/* Navigation */}
          <div className="relative z-10 px-4 py-6 sm:px-6 lg:px-8">
            <Link href="/admin/team">
              <Button variant="ghost" className="gap-2 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                <ArrowLeft className="w-4 h-4" />
                Back to Team
              </Button>
            </Link>
          </div>

          {/* Profile Header */}
          <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Profile Image & Basic Info */}
                <div className="flex items-start gap-6">
                  {/* Profile Image with Status Ring */}
                  <div className="relative group">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden ring-4 ring-gray-800 group-hover:ring-purple-500/50 transition-all duration-300 transform group-hover:scale-105">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.gamerName}`}
                          alt={member.gamerName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Online Status */}
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-gray-900 flex items-center justify-center">
                        <Wifi className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    {/* Rank Badge */}
                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      #{member.teamRank}
                    </div>
                  </div>

                  {/* Basic Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h1 className="text-4xl font-bold text-white">{member.gamerName}</h1>
                      <Badge className={`${getStatusColor(member.status)} text-white border-0 px-3 py-1`}>
                        {member.status.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-xl text-gray-300 mb-1">{member.realName}</p>
                    <p className="text-lg text-purple-400 mb-4">{member.profileTitle}</p>
                    
                    {/* Quick Stats */}
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Shield className="w-5 h-5" />
                        <span>{member.gtId}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-5 h-5" />
                        <span>Joined {new Date(member.joinedDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="w-5 h-5" />
                        <span>Active {member.lastActive}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons & Social Links */}
                <div className="flex flex-col gap-4 lg:ml-auto">
                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      onClick={() => setPayoutModal(true)}
                      className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      Quick Payout
                    </Button>
                    <Button 
                      onClick={() => setIssuePayrollModal(true)}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <DollarSign className="w-4 h-4 mr-2" />
                      Issue Payroll
                    </Button>
                    <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                    <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                      <Mail className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-center gap-3 justify-end">
                    {Object.entries(member.socialLinks || {}).map(([platform, handle]) => {
                      const Icon = socialIcons[platform as keyof typeof socialIcons];
                      return (
                        <a
                          key={platform}
                          href={`https://${platform}.com/${handle}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all hover:scale-110"
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Key Metrics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
                {[
                  { 
                    label: "Performance Score", 
                    value: `${member.performanceScore}%`, 
                    icon: Zap, 
                    color: "from-purple-500 to-pink-500",
                    trend: "+5%"
                  },
                  { 
                    label: "Total Earnings", 
                    value: formatCurrency(member.totalEarnings || 0), 
                    icon: DollarSign, 
                    color: "from-green-500 to-emerald-500",
                    trend: `+${member.monthlyGrowth}%`
                  },
                  { 
                    label: "Win Rate", 
                    value: `${member.winRate}%`, 
                    icon: Trophy, 
                    color: "from-yellow-500 to-orange-500",
                    trend: "+3.2%"
                  },
                  { 
                    label: "K/D Ratio", 
                    value: member.averageKD?.toFixed(2) || "0", 
                    icon: Crosshair, 
                    color: "from-red-500 to-pink-500",
                    trend: "+0.12"
                  },
                  { 
                    label: "Hours Played", 
                    value: member.hoursPlayed?.toLocaleString() || "0", 
                    icon: Clock, 
                    color: "from-blue-500 to-cyan-500",
                    trend: "+124h"
                  }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="relative group"
                    onMouseEnter={() => setHoveredStat(stat.label)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-300`} />
                    <Card className="relative bg-gray-800/50 backdrop-blur-sm border-gray-700 hover:border-gray-600 transition-all duration-300 hover:-translate-y-1">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color} bg-opacity-20`}>
                            <stat.icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-green-400 text-sm font-medium">{stat.trend}</span>
                        </div>
                        <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="max-w-7xl mx-auto">
            {/* Tabs */}
            <Tabs defaultValue="overview" className="mt-8">
              <TabsList className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 p-1">
                {[
                  { value: "overview", label: "Overview", icon: BarChart3 },
                  { value: "performance", label: "Performance", icon: TrendingUp },
                  { value: "earnings", label: "Earnings", icon: DollarSign },
                  { value: "goals", label: "Goals", icon: Target },
                  { value: "contracts", label: "Contracts", icon: FileSignature },
                  { value: "activity", label: "Activity", icon: Activity },
                  { value: "achievements", label: "Achievements", icon: Award }
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white flex items-center gap-2"
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Bio & Info */}
                  <Card className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Player Bio</h3>
                      <p className="text-gray-300 leading-relaxed mb-6">{member.bio}</p>
                      
                      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-700">
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Location</p>
                          <p className="text-white flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {member.location}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Email</p>
                          <p className="text-white flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            {member.email}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Phone</p>
                          <p className="text-white flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            {member.phone}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Website</p>
                          <p className="text-white flex items-center gap-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            {member.website}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Skills Radar Chart */}
                  <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-4">Skill Assessment</h3>
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={skillsData}>
                          <PolarGrid stroke="#374151" />
                          <PolarAngleAxis dataKey="skill" tick={{ fill: '#9CA3AF' }} />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#9CA3AF' }} />
                          <Radar
                            name="Skills"
                            dataKey="A"
                            stroke="#8B5CF6"
                            fill="#8B5CF6"
                            fillOpacity={0.5}
                            strokeWidth={2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Matches */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Recent Matches</h3>
                      <Button variant="ghost" className="text-purple-400 hover:text-purple-300">
                        View All
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                    
                    <div className="space-y-3">
                      {recentMatches.map((match) => (
                        <div
                          key={match.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-gray-900/50 hover:bg-gray-900/70 transition-all group"
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-lg font-bold ${
                              match.result === 'W' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                            }`}>
                              {match.result}
                            </div>
                            <div>
                              <div className="flex items-center gap-3">
                                <p className="text-white font-medium">{match.map}</p>
                                <Badge variant="outline" className="border-gray-600 text-gray-400">
                                  {match.agent}
                                </Badge>
                              </div>
                              <p className="text-gray-400 text-sm">{match.score}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <p className="text-white font-medium">{match.kd} K/D</p>
                              <p className="text-gray-400 text-sm">{match.date}</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-gray-400 transition-colors" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Performance Tab */}
              <TabsContent value="performance" className="mt-6 space-y-6">
                {/* Time Range Selector */}
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-white">Performance Analytics</h3>
                  <div className="flex gap-2">
                    {['week', 'month', 'year'].map((range) => (
                      <Button
                        key={range}
                        variant={activeTimeRange === range ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setActiveTimeRange(range)}
                        className={activeTimeRange === range 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' 
                          : 'border-gray-700 text-gray-400 hover:text-white'
                        }
                      >
                        {range.charAt(0).toUpperCase() + range.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Win Rate & K/D Chart */}
                  <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-white mb-4">Win Rate & K/D Trend</h4>
                      <ResponsiveContainer width="100%" height={300}>
                        <ComposedChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis dataKey="month" tick={{ fill: '#9CA3AF' }} />
                          <YAxis yAxisId="left" tick={{ fill: '#9CA3AF' }} />
                          <YAxis yAxisId="right" orientation="right" tick={{ fill: '#9CA3AF' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#1F2937',
                              border: '1px solid #374151',
                              borderRadius: '8px'
                            }}
                          />
                          <Legend />
                          <Area
                            yAxisId="left"
                            type="monotone"
                            dataKey="winRate"
                            stroke="#10B981"
                            fill="#10B981"
                            fillOpacity={0.3}
                            strokeWidth={2}
                            name="Win Rate %"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="kd"
                            stroke="#EF4444"
                            strokeWidth={3}
                            dot={{ fill: '#EF4444', r: 4 }}
                            name="K/D Ratio"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Matches & Damage Chart */}
                  <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-white mb-4">Matches & Average Damage</h4>
                      <ResponsiveContainer width="100%" height={300}>
                        <ComposedChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis dataKey="month" tick={{ fill: '#9CA3AF' }} />
                          <YAxis yAxisId="left" tick={{ fill: '#9CA3AF' }} />
                          <YAxis yAxisId="right" orientation="right" tick={{ fill: '#9CA3AF' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#1F2937',
                              border: '1px solid #374151',
                              borderRadius: '8px'
                            }}
                          />
                          <Legend />
                          <Bar
                            yAxisId="left"
                            dataKey="matches"
                            fill="#8B5CF6"
                            name="Matches Played"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="avgDamage"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            dot={{ fill: '#F59E0B', r: 4 }}
                            name="Avg Damage"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Performance Heatmap */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-medium text-white mb-4">Performance Heatmap</h4>
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: 52 }).map((_, weekIndex) => (
                        <div key={weekIndex} className="space-y-2">
                          {Array.from({ length: 7 }).map((_, dayIndex) => {
                            const intensity = Math.random();
                            const color = intensity > 0.8 ? 'bg-green-500' :
                                        intensity > 0.6 ? 'bg-green-600' :
                                        intensity > 0.4 ? 'bg-green-700' :
                                        intensity > 0.2 ? 'bg-green-800' : 'bg-gray-800';
                            return (
                              <div
                                key={dayIndex}
                                className={`w-full aspect-square ${color} rounded-sm hover:ring-2 hover:ring-white/50 transition-all cursor-pointer`}
                                title={`Week ${weekIndex + 1}, Day ${dayIndex + 1}`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-4 text-sm text-gray-400">
                      <span>Less</span>
                      <div className="flex gap-1">
                        {['bg-gray-800', 'bg-green-800', 'bg-green-700', 'bg-green-600', 'bg-green-500'].map((color, index) => (
                          <div key={index} className={`w-4 h-4 ${color} rounded-sm`} />
                        ))}
                      </div>
                      <span>More</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Earnings Tab */}
              <TabsContent value="earnings" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Earnings Breakdown Pie Chart */}
                  <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-white mb-4">Income Sources</h4>
                      <ResponsiveContainer width="100%" height={300}>
                        <RePieChart>
                          <Pie
                            data={earningsBreakdown}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {earningsBreakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#1F2937',
                              border: '1px solid #374151',
                              borderRadius: '8px'
                            }}
                          />
                        </RePieChart>
                      </ResponsiveContainer>
                      
                      {/* Legend */}
                      <div className="space-y-2 mt-4">
                        {earningsBreakdown.map((item) => (
                          <div key={item.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                              <span className="text-gray-400 text-sm">{item.name}</span>
                            </div>
                            <span className="text-white font-medium">{formatCurrency(item.value)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Monthly Earnings Trend */}
                  <Card className="lg:col-span-2 bg-gray-800/50 backdrop-blur-sm border-gray-700">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium text-white mb-4">Monthly Earnings Trend</h4>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={performanceData}>
                          <defs>
                            <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                          <XAxis dataKey="month" tick={{ fill: '#9CA3AF' }} />
                          <YAxis tick={{ fill: '#9CA3AF' }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#1F2937',
                              border: '1px solid #374151',
                              borderRadius: '8px'
                            }}
                            formatter={(value: any) => formatCurrency(value)}
                          />
                          <Area
                            type="monotone"
                            dataKey="earnings"
                            stroke="#10B981"
                            fillOpacity={1}
                            fill="url(#earningsGradient)"
                            strokeWidth={3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Payment Details */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-medium text-white mb-4">Payment Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Payment Type</p>
                          <p className="text-white text-lg font-medium capitalize">{member.payType}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Base Rate</p>
                          <p className="text-white text-lg font-medium">{formatCurrency(member.payRate)}/month</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Next Payment</p>
                          <p className="text-white text-lg font-medium">July 1, 2024</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Payment Method</p>
                          <p className="text-white text-lg font-medium">Direct Deposit</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <p className="text-gray-400 text-sm mb-1">YTD Earnings</p>
                          <p className="text-white text-lg font-medium">{formatCurrency(member.totalEarnings || 0)}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm mb-1">Pending Bonuses</p>
                          <p className="text-white text-lg font-medium">{formatCurrency(2500)}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Goals Tab */}
              <TabsContent value="goals" className="mt-6 space-y-6">
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Active Goals</h3>
                      <Button 
                        onClick={() => setAssignGoalModal(true)}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Assign Goal
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        {
                          id: 1,
                          title: "Reach 70% Win Rate",
                          description: "Maintain a 70% win rate for the month",
                          progress: 67.8,
                          deadline: "Jun 30, 2024",
                          reward: 500,
                          status: "in-progress",
                          proofRequired: true,
                          proofSubmitted: false,
                          type: "performance",
                          kpi: "Win Rate ≥ 70%"
                        },
                        {
                          id: 2,
                          title: "Stream 100 Hours",
                          description: "Complete 100 hours of streaming this month",
                          progress: 85,
                          deadline: "Jun 30, 2024",
                          reward: 300,
                          status: "in-progress",
                          proofRequired: true,
                          proofSubmitted: true,
                          type: "activity",
                          kpi: "100 hours total"
                        },
                        {
                          id: 3,
                          title: "Tournament Victory",
                          description: "Win the Summer Championship",
                          progress: 100,
                          deadline: "Jun 15, 2024",
                          reward: 2000,
                          status: "completed",
                          proofRequired: true,
                          proofSubmitted: true,
                          type: "achievement",
                          kpi: "1st Place"
                        }
                      ].map((goal) => (
                        <div key={goal.id} className="p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900/70 transition-all group">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="text-lg font-medium text-white">{goal.title}</h4>
                                <Badge variant="outline" className="border-purple-500/50 text-purple-400">
                                  {goal.type}
                                </Badge>
                              </div>
                              <p className="text-gray-400 text-sm mb-2">{goal.description}</p>
                              <p className="text-xs text-gray-500">KPI: {goal.kpi}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <Badge className={`${
                                goal.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                              } border-0`}>
                                {goal.status === 'completed' ? 'Completed' : 'In Progress'}
                              </Badge>
                              {goal.proofRequired && (
                                <Badge className={`${
                                  goal.proofSubmitted ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-700 text-gray-400'
                                } border-0 text-xs`}>
                                  {goal.proofSubmitted ? 'Proof Submitted' : 'Proof Pending'}
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-gray-400">Progress</span>
                              <span className="text-white font-medium">{goal.progress}%</span>
                            </div>
                            <Progress value={goal.progress} className="h-2" />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-400">
                                <Calendar className="w-4 h-4" />
                                {goal.deadline}
                              </div>
                              <div className="flex items-center gap-2 text-green-400">
                                <DollarSign className="w-4 h-4" />
                                +{formatCurrency(goal.reward)}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              {goal.status === 'in-progress' && goal.proofSubmitted && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-green-500/50 text-green-400 hover:bg-green-500/20"
                                  onClick={() => {
                                    setSelectedGoal(goal);
                                    setVerifyGoalModal(true);
                                  }}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Verify
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800"
                                onClick={() => {
                                  setSelectedGoal(goal);
                                  setViewGoalModal(true);
                                }}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Goals Summary */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Total Goals</p>
                        <p className="text-2xl font-bold text-white">12</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Completed</p>
                        <p className="text-2xl font-bold text-green-400">8</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Earnings from Goals</p>
                        <p className="text-2xl font-bold text-purple-400">{formatCurrency(5800)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Contracts Tab */}
              <TabsContent value="contracts" className="mt-6 space-y-6">
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Contracts & Agreements</h3>
                      <div className="flex gap-3">
                        <Button 
                          onClick={() => setUploadContractModal(true)}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Upload Contract
                        </Button>
                        <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                          <FileText className="w-4 h-4 mr-2" />
                          View All
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        {
                          id: 1,
                          type: "Player Contract",
                          title: "GT Gaming - Pro Player Agreement",
                          status: "active",
                          startDate: "Jan 15, 2024",
                          endDate: "Jan 15, 2025",
                          value: 38400,
                          documents: 3,
                          signed: true,
                          signingDate: "Jan 14, 2024",
                          nextPayment: "Jul 1, 2024",
                          monthlyValue: 3200,
                          clauses: ["Performance Bonus", "Streaming Requirements", "Tournament Participation"]
                        },
                        {
                          id: 2,
                          type: "Sponsorship",
                          title: "Razer Sponsorship Deal",
                          status: "active",
                          startDate: "Mar 1, 2024",
                          endDate: "Mar 1, 2025",
                          value: 12000,
                          documents: 2,
                          signed: true,
                          signingDate: "Feb 28, 2024",
                          nextPayment: "Sep 1, 2024",
                          quarterlyValue: 3000,
                          requirements: ["Social Media Posts: 4/month", "Logo Display", "Product Usage"]
                        },
                        {
                          id: 3,
                          type: "Content Creation",
                          title: "YouTube Partnership Agreement",
                          status: "pending",
                          startDate: "Jul 1, 2024",
                          endDate: "Jul 1, 2025",
                          value: 18000,
                          documents: 1,
                          signed: false,
                          signingDeadline: "Jun 25, 2024",
                          monthlyValue: 1500,
                          deliverables: ["2 Videos/week", "Minimum 10min duration", "Brand Integration"]
                        }
                      ].map((contract) => (
                        <div key={contract.id} className="p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900/70 transition-all group">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <FileSignature className="w-5 h-5 text-purple-400" />
                                <span className="text-sm text-purple-400">{contract.type}</span>
                                <Badge className={`${
                                  contract.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                                } border-0`}>
                                  {contract.status}
                                </Badge>
                                {contract.signed ? (
                                  <Badge className="bg-blue-500/20 text-blue-400 border-0">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Signed
                                  </Badge>
                                ) : (
                                  <Badge className="bg-red-500/20 text-red-400 border-0">
                                    <AlertCircle className="w-3 h-3 mr-1" />
                                    Awaiting Signature
                                  </Badge>
                                )}
                              </div>
                              <h4 className="text-lg font-medium text-white mb-2">{contract.title}</h4>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div>
                                  <p className="text-xs text-gray-500 mb-1">Duration</p>
                                  <p className="text-sm text-gray-300">{contract.startDate} - {contract.endDate}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-500 mb-1">Total Value</p>
                                  <p className="text-sm text-white font-medium">{formatCurrency(contract.value)}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-500 mb-1">
                                    {contract.monthlyValue ? 'Monthly' : 'Quarterly'} Payment
                                  </p>
                                  <p className="text-sm text-green-400 font-medium">
                                    {formatCurrency(contract.monthlyValue || contract.quarterlyValue || 0)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-xs text-gray-500 mb-1">Documents</p>
                                  <p className="text-sm text-gray-300">{contract.documents} files</p>
                                </div>
                              </div>
                              
                              {/* Contract Details */}
                              {contract.clauses && (
                                <div className="mb-3">
                                  <p className="text-xs text-gray-500 mb-1">Key Clauses</p>
                                  <div className="flex flex-wrap gap-2">
                                    {contract.clauses.map((clause, idx) => (
                                      <Badge key={idx} variant="outline" className="border-gray-700 text-gray-400 text-xs">
                                        {clause}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              {contract.requirements && (
                                <div className="mb-3">
                                  <p className="text-xs text-gray-500 mb-1">Requirements</p>
                                  <div className="flex flex-wrap gap-2">
                                    {contract.requirements.map((req, idx) => (
                                      <Badge key={idx} variant="outline" className="border-gray-700 text-gray-400 text-xs">
                                        {req}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              {contract.deliverables && (
                                <div className="mb-3">
                                  <p className="text-xs text-gray-500 mb-1">Deliverables</p>
                                  <div className="flex flex-wrap gap-2">
                                    {contract.deliverables.map((del, idx) => (
                                      <Badge key={idx} variant="outline" className="border-gray-700 text-gray-400 text-xs">
                                        {del}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                            <div className="flex items-center gap-4 text-sm">
                              {contract.signed ? (
                                <>
                                  <div className="flex items-center gap-2 text-gray-400">
                                    <FileCheck className="w-4 h-4" />
                                    Signed on {contract.signingDate}
                                  </div>
                                  {contract.nextPayment && (
                                    <div className="flex items-center gap-2 text-green-400">
                                      <DollarSign className="w-4 h-4" />
                                      Next: {contract.nextPayment}
                                    </div>
                                  )}
                                </>
                              ) : (
                                <div className="flex items-center gap-2 text-yellow-400">
                                  <Clock className="w-4 h-4" />
                                  Sign by {contract.signingDeadline}
                                </div>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800"
                                onClick={() => {
                                  setSelectedContract(contract);
                                  setViewContractModal(true);
                                }}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-700 text-gray-400 hover:text-white hover:bg-gray-800"
                              >
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                              {!contract.signed && (
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  <FileSignature className="w-4 h-4 mr-1" />
                                  Sign Now
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Contract Summary */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Active Contracts</p>
                        <p className="text-2xl font-bold text-white">2</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Pending Signature</p>
                        <p className="text-2xl font-bold text-yellow-400">1</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Total Value</p>
                        <p className="text-2xl font-bold text-green-400">{formatCurrency(68400)}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Monthly Income</p>
                        <p className="text-2xl font-bold text-purple-400">{formatCurrency(4700)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="activity" className="mt-6 space-y-6">
                {/* Transactions Section */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Financial Transactions</h3>
                      <Button 
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                        onClick={() => setNewTransactionModal(true)}
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        New Transaction
                      </Button>
                    </div>
                    
                    {/* Transaction Summary */}
                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="p-4 rounded-lg bg-gray-900">
                        <p className="text-gray-400 text-sm mb-1">Total Paid</p>
                        <p className="text-2xl font-bold text-green-400">{formatCurrency(45500)}</p>
                        <p className="text-gray-500 text-xs mt-1">Lifetime</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900">
                        <p className="text-gray-400 text-sm mb-1">Pending</p>
                        <p className="text-2xl font-bold text-yellow-400">{formatCurrency(2500)}</p>
                        <p className="text-gray-500 text-xs mt-1">In Process</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900">
                        <p className="text-gray-400 text-sm mb-1">This Month</p>
                        <p className="text-2xl font-bold text-blue-400">{formatCurrency(5500)}</p>
                        <p className="text-gray-500 text-xs mt-1">June 2024</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900">
                        <p className="text-gray-400 text-sm mb-1">Last Payment</p>
                        <p className="text-lg font-bold text-white">{formatCurrency(5000)}</p>
                        <p className="text-gray-500 text-xs mt-1">2 days ago</p>
                      </div>
                    </div>
                    
                    {/* Transaction List */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-gray-400 text-sm">Recent Transactions</p>
                        <Button 
                          variant="ghost" 
                          className="text-blue-400 hover:text-blue-300 text-sm"
                          onClick={() => setViewTransactionsModal(true)}
                        >
                          View All
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                      
                      {/* Transaction Items */}
                      <div className="space-y-2">
                        {/* Salary Payment */}
                        <div className="p-4 rounded-lg bg-gray-900 hover:bg-gray-900/80 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                                <ArrowDownLeft className="w-6 h-6 text-green-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium">Monthly Salary</p>
                                <p className="text-gray-400 text-sm">June 1, 2024 • Direct Deposit</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-green-400 font-bold text-lg">+{formatCurrency(5000)}</p>
                              <Badge className="bg-green-500/20 text-green-400 border-0">Completed</Badge>
                            </div>
                          </div>
                        </div>
                        
                        {/* Performance Bonus */}
                        <div className="p-4 rounded-lg bg-gray-900 hover:bg-gray-900/80 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                                <Gift className="w-6 h-6 text-purple-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium">Performance Bonus</p>
                                <p className="text-gray-400 text-sm">May 28, 2024 • Goal Achievement</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-purple-400 font-bold text-lg">+{formatCurrency(500)}</p>
                              <Badge className="bg-green-500/20 text-green-400 border-0">Completed</Badge>
                            </div>
                          </div>
                        </div>
                        
                        {/* Pending Tournament Prize */}
                        <div className="p-4 rounded-lg bg-gray-900 hover:bg-gray-900/80 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                <Trophy className="w-6 h-6 text-yellow-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium">Tournament Prize</p>
                                <p className="text-gray-400 text-sm">Processing • Expected June 30</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-yellow-400 font-bold text-lg">+{formatCurrency(2500)}</p>
                              <Badge className="bg-yellow-500/20 text-yellow-400 border-0">Pending</Badge>
                            </div>
                          </div>
                        </div>
                        
                        {/* Equipment Reimbursement */}
                        <div className="p-4 rounded-lg bg-gray-900 hover:bg-gray-900/80 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                                <RefreshCw className="w-6 h-6 text-blue-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium">Equipment Reimbursement</p>
                                <p className="text-gray-400 text-sm">May 15, 2024 • Gaming Headset</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-blue-400 font-bold text-lg">+{formatCurrency(250)}</p>
                              <Badge className="bg-green-500/20 text-green-400 border-0">Completed</Badge>
                            </div>
                          </div>
                        </div>
                        
                        {/* Advance Deduction */}
                        <div className="p-4 rounded-lg bg-gray-900 hover:bg-gray-900/80 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                                <ArrowUpRight className="w-6 h-6 text-red-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium">Advance Repayment</p>
                                <p className="text-gray-400 text-sm">May 1, 2024 • Salary Deduction</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-red-400 font-bold text-lg">-{formatCurrency(300)}</p>
                              <Badge className="bg-green-500/20 text-green-400 border-0">Completed</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Attendance Section */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Attendance & Work Hours</h3>
                      <Button 
                        onClick={() => setAttendanceApprovalModal(true)}
                        variant="outline" 
                        className="border-gray-700 text-gray-300 hover:bg-gray-800"
                      >
                        <Clock className="w-4 h-4 mr-2" />
                        Manage Attendance
                      </Button>
                    </div>
                    
                    {/* Current Week Overview */}
                    <div className="grid grid-cols-7 gap-2 mb-6">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                        const isToday = index === 2; // Wednesday
                        const hasCheckedIn = index < 3;
                        const hoursWorked = hasCheckedIn ? [8.5, 7.2, 6.8, 0, 0, 0, 0][index] : 0;
                        
                        return (
                          <div 
                            key={day}
                            className={`p-4 rounded-lg text-center ${
                              isToday ? 'bg-purple-900/20 border border-purple-500/50' : 'bg-gray-900/50'
                            }`}
                          >
                            <p className="text-xs text-gray-500 mb-1">{day}</p>
                            <p className="text-sm font-medium text-white mb-2">{new Date().getDate() - 2 + index}</p>
                            {hasCheckedIn ? (
                              <>
                                <CheckCircle className="w-5 h-5 text-green-400 mx-auto mb-1" />
                                <p className="text-xs text-gray-400">{hoursWorked}h</p>
                              </>
                            ) : (
                              <div className="w-5 h-5 mx-auto mb-1" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                    
                    {/* Attendance Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">This Week</p>
                        <p className="text-2xl font-bold text-white">22.5h</p>
                        <p className="text-xs text-green-400">+2.5h vs target</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">This Month</p>
                        <p className="text-2xl font-bold text-white">142h</p>
                        <p className="text-xs text-gray-500">18 days worked</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Attendance Rate</p>
                        <p className="text-2xl font-bold text-green-400">95%</p>
                        <p className="text-xs text-gray-500">Excellent</p>
                      </div>
                      <div className="p-4 rounded-lg bg-gray-900/50">
                        <p className="text-gray-400 text-sm mb-1">Current Status</p>
                        {member.status === 'active' ? (
                          <>
                            <p className="text-2xl font-bold text-green-400">Online</p>
                            <p className="text-xs text-gray-500">Since 9:00 AM</p>
                          </>
                        ) : (
                          <>
                            <p className="text-2xl font-bold text-gray-400">Offline</p>
                            <p className="text-xs text-gray-500">Last seen 2h ago</p>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-6">Recent Activity</h3>
                    
                    <div className="space-y-4">
                      {[
                        {
                          type: "attendance",
                          title: "Checked In",
                          description: "Started work session at 9:00 AM",
                          time: "Today, 9:00 AM",
                          icon: Clock,
                          color: "text-green-400"
                        },
                        {
                          type: "match",
                          title: "Ranked Match Victory",
                          description: "Won on Haven with 28/12/5 KDA",
                          time: "2 hours ago",
                          icon: Gamepad2,
                          color: "text-green-400"
                        },
                        {
                          type: "stream",
                          title: "Live Stream Ended",
                          description: "4 hour stream, peaked at 2.3K viewers",
                          time: "5 hours ago",
                          icon: Twitch,
                          color: "text-purple-400"
                        },
                        {
                          type: "goal",
                          title: "Goal Completed",
                          description: "Tournament Victory - Earned $2,000 bonus",
                          time: "2 days ago",
                          icon: Trophy,
                          color: "text-yellow-400"
                        },
                        {
                          type: "attendance",
                          title: "Checked Out",
                          description: "Ended work session after 8.5 hours",
                          time: "Yesterday, 5:30 PM",
                          icon: Clock,
                          color: "text-red-400"
                        },
                        {
                          type: "contract",
                          title: "Contract Signed",
                          description: "YouTube Partnership Agreement",
                          time: "3 days ago",
                          icon: FileSignature,
                          color: "text-blue-400"
                        },
                        {
                          type: "payment",
                          title: "Payment Received",
                          description: "Monthly salary + performance bonus",
                          time: "5 days ago",
                          icon: DollarSign,
                          color: "text-green-400"
                        }
                      ].map((activity, index) => (
                        <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-900/50 transition-all group">
                          <div className={`p-2 rounded-lg bg-gray-800 ${activity.color}`}>
                            <activity.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-medium mb-1">{activity.title}</h4>
                            <p className="text-gray-400 text-sm">{activity.description}</p>
                          </div>
                          <div className="text-right">
                            <span className="text-gray-500 text-sm">{activity.time}</span>
                            {activity.type === 'attendance' && (
                              <Button 
                                size="sm" 
                                variant="ghost" 
                                className="opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                                onClick={() => setAttendanceApprovalModal(true)}
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements" className="mt-6 space-y-6">
                <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-semibold text-white">Achievements & Badges</h3>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Trophy className="w-5 h-5 text-yellow-500" />
                        <span>{member.achievements} Total</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {[
                        { name: "First Blood", icon: Sword, rarity: "common", completed: true },
                        { name: "Ace Master", icon: Star, rarity: "rare", completed: true },
                        { name: "Clutch King", icon: Crown, rarity: "epic", completed: true },
                        { name: "MVP", icon: Trophy, rarity: "legendary", completed: true },
                        { name: "Team Player", icon: Users, rarity: "common", completed: true },
                        { name: "Sharpshooter", icon: Crosshair, rarity: "rare", completed: true },
                        { name: "Strategist", icon: Target, rarity: "epic", completed: false },
                        { name: "Champion", icon: Medal, rarity: "legendary", completed: false }
                      ].map((achievement, index) => {
                        const rarityColors: Record<string, string> = {
                          common: 'from-gray-500 to-gray-600',
                          rare: 'from-blue-500 to-blue-600',
                          epic: 'from-purple-500 to-purple-600',
                          legendary: 'from-yellow-500 to-orange-600'
                        };
                        
                        return (
                          <div
                            key={index}
                            className={`relative p-6 rounded-lg bg-gray-900/50 border ${
                              achievement.completed ? 'border-gray-700' : 'border-gray-800 opacity-50'
                            } hover:border-gray-600 transition-all group`}
                          >
                            <div className={`absolute inset-0 bg-gradient-to-br ${rarityColors[achievement.rarity]} opacity-0 group-hover:opacity-10 rounded-lg transition-opacity`} />
                            <div className="relative flex flex-col items-center text-center">
                              <div className={`p-3 rounded-lg bg-gradient-to-br ${rarityColors[achievement.rarity]} mb-3`}>
                                <achievement.icon className="w-8 h-8 text-white" />
                              </div>
                              <h4 className="text-white font-medium">{achievement.name}</h4>
                              <p className="text-gray-500 text-xs mt-1 capitalize">{achievement.rarity}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Modals */}
      {/* Assign Goal Modal */}
      <Dialog open={assignGoalModal} onOpenChange={setAssignGoalModal}>
        <DialogContent className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 backdrop-blur-xl border border-purple-500/20 text-white max-w-2xl shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-purple-600/10 rounded-lg" />
          <div className="relative z-10">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Assign New Goal to {member.gamerName}
              </DialogTitle>
              <DialogDescription className="text-gray-300 mt-2">
                Create a new performance goal with specific KPIs and rewards
              </DialogDescription>
            </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Goal Title</Label>
              <Input 
                placeholder="e.g., Reach 80% Win Rate" 
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            
            <div>
              <Label>Goal Type</Label>
              <Select>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select goal type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="performance">Performance</SelectItem>
                  <SelectItem value="activity">Activity</SelectItem>
                  <SelectItem value="achievement">Achievement</SelectItem>
                  <SelectItem value="content">Content Creation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Target KPI</Label>
                <Input 
                  placeholder="e.g., Win Rate ≥ 80%" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div>
                <Label>Deadline</Label>
                <Input 
                  type="date" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>
            
            <div>
              <Label>Description</Label>
              <Textarea 
                placeholder="Detailed description of the goal requirements..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Reward Amount ($)</Label>
                <Input 
                  type="number" 
                  placeholder="500" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div>
                <Label>Proof Required</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <Checkbox id="proof" defaultChecked />
                  <label htmlFor="proof" className="text-sm text-gray-300">
                    Member must submit proof of completion
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setAssignGoalModal(false)} className="border-gray-700 text-gray-300">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Goal Assigned",
                  description: "New goal has been assigned to " + member.gamerName,
                });
                setAssignGoalModal(false);
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              Assign Goal
            </Button>
          </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      {/* Verify Goal Modal */}
      <Dialog open={verifyGoalModal} onOpenChange={setVerifyGoalModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Verify Goal Completion</DialogTitle>
            <DialogDescription className="text-gray-400">
              Review the submitted proof and approve or reject the goal completion
            </DialogDescription>
          </DialogHeader>
          
          {selectedGoal && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-800">
                <h4 className="font-medium text-white mb-2">{selectedGoal.title}</h4>
                <p className="text-gray-400 text-sm">{selectedGoal.description}</p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="text-gray-500">KPI: {selectedGoal.kpi}</span>
                  <span className="text-green-400">Reward: {formatCurrency(selectedGoal.reward)}</span>
                </div>
              </div>
              
              <div>
                <Label>Proof Submitted</Label>
                <div className="mt-2 space-y-2">
                  <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-purple-400" />
                      <span className="text-sm">Screenshot_winrate.png</span>
                    </div>
                    <Button size="sm" variant="ghost" className="text-purple-400">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-purple-400" />
                      <span className="text-sm">Match_history.csv</span>
                    </div>
                    <Button size="sm" variant="ghost" className="text-purple-400">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
              
              <div>
                <Label>Verification Notes</Label>
                <Textarea 
                  placeholder="Add any notes about the verification..."
                  className="bg-gray-800 border-gray-700 text-white"
                  rows={3}
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                toast({
                  title: "Goal Rejected",
                  description: "The goal completion has been rejected",
                  variant: "destructive"
                });
                setVerifyGoalModal(false);
              }}
              className="border-red-500/50 text-red-400 hover:bg-red-500/20"
            >
              <XCircle className="w-4 h-4 mr-1" />
              Reject
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Goal Verified",
                  description: "Goal completion approved and reward issued",
                });
                setVerifyGoalModal(false);
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Approve & Pay
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Issue Payroll Modal */}
      <Dialog open={issuePayrollModal} onOpenChange={setIssuePayrollModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Issue Payroll for {member.gamerName}</DialogTitle>
            <DialogDescription className="text-gray-400">
              Process salary payment and additional earnings
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Base Salary</p>
                <p className="text-2xl font-bold text-white">{formatCurrency(member.payRate)}</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Performance Bonus</p>
                <p className="text-2xl font-bold text-green-400">{formatCurrency(850)}</p>
              </div>
            </div>
            
            <div>
              <Label>Additional Earnings</Label>
              <div className="space-y-2 mt-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800">
                  <span className="text-sm text-gray-300">Goal Completions</span>
                  <span className="text-green-400 font-medium">{formatCurrency(500)}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800">
                  <span className="text-sm text-gray-300">Tournament Winnings</span>
                  <span className="text-green-400 font-medium">{formatCurrency(2000)}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-gray-800">
                  <span className="text-sm text-gray-300">Content Creation</span>
                  <span className="text-green-400 font-medium">{formatCurrency(300)}</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-lg bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/20">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-white">Total Payment</span>
                <span className="text-2xl font-bold text-white">{formatCurrency(6850)}</span>
              </div>
            </div>
            
            <div>
              <Label>Payment Method</Label>
              <Select defaultValue="bank">
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="bank">Direct Bank Transfer</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Payment Notes</Label>
              <Textarea 
                placeholder="Add any payment notes..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={2}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIssuePayrollModal(false)} className="border-gray-700 text-gray-300">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Payroll Issued",
                  description: "Payment of $6,850 has been processed",
                });
                setIssuePayrollModal(false);
              }}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <DollarSign className="w-4 h-4 mr-1" />
              Process Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Payout Modal */}
      <Dialog open={payoutModal} onOpenChange={setPayoutModal}>
        <DialogContent className="glass-card bg-gray-900 border-white/20 max-w-2xl">
          <DialogHeader className="border-b border-white/10 pb-4">
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Quick Payout
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Send instant payment to {member.gamerName}
            </DialogDescription>
          </DialogHeader>
          
          <DialogBody className="space-y-6">
            {/* Recipient Info */}
            <div className="glass-card p-4 bg-purple-500/10 border border-purple-500/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-lg font-bold text-purple-400">
                    {member.gamerName.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">{member.gamerName}</p>
                  <p className="text-sm text-gray-400">{member.realName} • {member.role}</p>
                </div>
              </div>
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label className="text-white">Payout Amount</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="number"
                  placeholder="0.00"
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
            </div>

            {/* Payout Reason */}
            <div className="space-y-2">
              <Label className="text-white">Reason for Payout</Label>
              <Select>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/20">
                  <SelectItem value="bonus">Performance Bonus</SelectItem>
                  <SelectItem value="prize">Tournament Prize</SelectItem>
                  <SelectItem value="advance">Salary Advance</SelectItem>
                  <SelectItem value="reimbursement">Expense Reimbursement</SelectItem>
                  <SelectItem value="incentive">Special Incentive</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label className="text-white">Payment Method</Label>
              <div className="grid grid-cols-3 gap-3">
                <button className="glass-card p-4 border border-white/10 hover:border-yellow-500/30 transition-all">
                  <div className="flex flex-col items-center gap-2">
                    <Building className="w-6 h-6 text-purple-400" />
                    <span className="text-sm text-white">Bank</span>
                  </div>
                </button>
                <button className="glass-card p-4 border border-white/10 hover:border-yellow-500/30 transition-all">
                  <div className="flex flex-col items-center gap-2">
                    <Smartphone className="w-6 h-6 text-blue-400" />
                    <span className="text-sm text-white">UPI</span>
                  </div>
                </button>
                <button className="glass-card p-4 border border-white/10 hover:border-yellow-500/30 transition-all">
                  <div className="flex flex-col items-center gap-2">
                    <Wallet className="w-6 h-6 text-green-400" />
                    <span className="text-sm text-white">Wallet</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label className="text-white">Additional Notes (Optional)</Label>
              <Textarea
                placeholder="Add any notes about this payout..."
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 min-h-[80px]"
              />
            </div>

            {/* Processing Info */}
            <Card className="glass-card bg-yellow-500/10 border-yellow-500/30">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  <h4 className="text-white font-semibold">Instant Processing</h4>
                </div>
                <p className="text-sm text-gray-300">
                  Funds will be transferred immediately and should arrive within 2 hours
                </p>
              </CardContent>
            </Card>
          </DialogBody>

          <DialogFooter className="border-t border-white/10 pt-4">
            <Button
              variant="outline"
              onClick={() => setPayoutModal(false)}
              className="glass border-white/10 hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast({
                  title: "Payout Initiated",
                  description: `Processing instant payout to ${member.gamerName}`,
                });
                setPayoutModal(false);
              }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
            >
              <Zap className="w-4 h-4 mr-2" />
              Send Payout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Contract Modal */}
      <Dialog open={uploadContractModal} onOpenChange={setUploadContractModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upload New Contract</DialogTitle>
            <DialogDescription className="text-gray-400">
              Upload a new contract or agreement for {member.gamerName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Contract Type</Label>
              <Select>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select contract type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="player">Player Contract</SelectItem>
                  <SelectItem value="sponsorship">Sponsorship Agreement</SelectItem>
                  <SelectItem value="content">Content Creation</SelectItem>
                  <SelectItem value="nda">Non-Disclosure Agreement</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Contract Title</Label>
              <Input 
                placeholder="e.g., Red Bull Sponsorship Deal" 
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Start Date</Label>
                <Input 
                  type="date" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <div>
                <Label>End Date</Label>
                <Input 
                  type="date" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
            </div>
            
            <div>
              <Label>Contract Value ($)</Label>
              <Input 
                type="number" 
                placeholder="0" 
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            
            <div>
              <Label>Upload Documents</Label>
              <div className="mt-2 border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-colors cursor-pointer">
                <FileText className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                <p className="text-gray-400 text-sm">Click to upload or drag and drop</p>
                <p className="text-gray-500 text-xs mt-1">PDF, DOC, DOCX up to 10MB</p>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadContractModal(false)} className="border-gray-700 text-gray-300">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Contract Uploaded",
                  description: "Contract has been uploaded and sent for signature",
                });
                setUploadContractModal(false);
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              Upload Contract
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Goal Modal */}
      <Dialog open={viewGoalModal} onOpenChange={setViewGoalModal}>
        <DialogContent className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 backdrop-blur-xl border border-purple-500/20 text-white max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-purple-600/10 rounded-lg" />
          <div className="relative z-10">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Goal Details: {selectedGoal?.title}
              </DialogTitle>
              <DialogDescription className="text-gray-300 mt-2">
                View goal information, progress, and manage attached files
              </DialogDescription>
            </DialogHeader>
          
          {selectedGoal && (
            <div className="space-y-6">
              {/* Goal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Type</p>
                  <p className="text-white font-medium capitalize">{selectedGoal.type}</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Status</p>
                  <Badge className={`${
                    selectedGoal.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                  } border-0`}>
                    {selectedGoal.status === 'completed' ? 'Completed' : 'In Progress'}
                  </Badge>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">KPI Target</p>
                  <p className="text-white font-medium">{selectedGoal.kpi}</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Reward</p>
                  <p className="text-green-400 font-medium">{formatCurrency(selectedGoal.reward)}</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Progress</p>
                  <p className="text-white font-medium">{selectedGoal.progress}%</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Deadline</p>
                  <p className="text-white font-medium">{selectedGoal.deadline}</p>
                </div>
              </div>
              
              {/* Description */}
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-2">Description</p>
                <p className="text-gray-300">{selectedGoal.description}</p>
              </div>
              
              {/* Attached Files */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-white">Attached Files & Resources</h4>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                  >
                    <FilePlus className="w-4 h-4 mr-1" />
                    Add File
                  </Button>
                </div>
                
                {/* File Type Tabs */}
                <Tabs defaultValue="all" className="mb-4">
                  <TabsList className="bg-gray-800">
                    <TabsTrigger value="all">All Files</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                    <TabsTrigger value="images">Images</TabsTrigger>
                    <TabsTrigger value="videos">Videos</TabsTrigger>
                    <TabsTrigger value="links">Links</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="all" className="space-y-2 mt-4">
                    {/* PDF Document */}
                    <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between group hover:bg-gray-800/80">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-red-400" />
                        <div>
                          <p className="text-white font-medium">Goal_Requirements.pdf</p>
                          <p className="text-gray-500 text-xs">1.2 MB • Uploaded 2 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                          <FileX className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Image */}
                    <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between group hover:bg-gray-800/80">
                      <div className="flex items-center gap-3">
                        <ImageIcon className="w-8 h-8 text-green-400" />
                        <div>
                          <p className="text-white font-medium">Performance_Chart.png</p>
                          <p className="text-gray-500 text-xs">856 KB • Uploaded yesterday</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                          <FileX className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Video */}
                    <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between group hover:bg-gray-800/80">
                      <div className="flex items-center gap-3">
                        <FileVideo className="w-8 h-8 text-purple-400" />
                        <div>
                          <p className="text-white font-medium">Training_Session_01.mp4</p>
                          <p className="text-gray-500 text-xs">125 MB • Uploaded 3 days ago</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                          <FileX className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Link */}
                    <div className="p-3 rounded-lg bg-gray-800 flex items-center justify-between group hover:bg-gray-800/80">
                      <div className="flex items-center gap-3">
                        <Link2 className="w-8 h-8 text-blue-400" />
                        <div>
                          <p className="text-white font-medium">Reference Guide</p>
                          <p className="text-gray-500 text-xs">https://docs.example.com/goals/guide</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                          <FileX className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
              
              {/* Upload New File */}
              <div className="p-4 rounded-lg bg-gray-800">
                <h4 className="text-lg font-medium text-white mb-4">Upload New File</h4>
                <div className="grid grid-cols-4 gap-3">
                  <button
                    onClick={() => setUploadFileType('pdf')}
                    className={`p-4 rounded-lg border transition-all ${
                      uploadFileType === 'pdf' 
                        ? 'border-purple-500 bg-purple-500/10' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <FileText className="w-8 h-8 text-red-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-300">PDF</p>
                  </button>
                  <button
                    onClick={() => setUploadFileType('image')}
                    className={`p-4 rounded-lg border transition-all ${
                      uploadFileType === 'image' 
                        ? 'border-purple-500 bg-purple-500/10' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <ImageIcon className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-300">Image</p>
                  </button>
                  <button
                    onClick={() => setUploadFileType('video')}
                    className={`p-4 rounded-lg border transition-all ${
                      uploadFileType === 'video' 
                        ? 'border-purple-500 bg-purple-500/10' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <FileVideo className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-300">Video</p>
                  </button>
                  <button
                    onClick={() => setUploadFileType('link')}
                    className={`p-4 rounded-lg border transition-all ${
                      uploadFileType === 'link' 
                        ? 'border-purple-500 bg-purple-500/10' 
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <Link2 className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-300">Link</p>
                  </button>
                </div>
                
                {uploadFileType === 'link' ? (
                  <div className="mt-4">
                    <Label>URL</Label>
                    <Input 
                      type="url" 
                      placeholder="https://example.com" 
                      className="bg-gray-900 border-gray-700 text-white"
                    />
                  </div>
                ) : (
                  <div className="mt-4 border-2 border-dashed border-gray-700 rounded-lg p-6 text-center hover:border-gray-600 transition-colors cursor-pointer">
                    <FolderOpen className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">Click to upload or drag and drop</p>
                    <p className="text-gray-500 text-xs mt-1">
                      {uploadFileType === 'pdf' && 'PDF files up to 10MB'}
                      {uploadFileType === 'image' && 'PNG, JPG, GIF up to 5MB'}
                      {uploadFileType === 'video' && 'MP4, AVI, MOV up to 100MB'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewGoalModal(false)} className="border-gray-700 text-gray-300">
              Close
            </Button>
            <Button 
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Contract Modal */}
      <Dialog open={viewContractModal} onOpenChange={setViewContractModal}>
        <DialogContent className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 backdrop-blur-xl border border-purple-500/20 text-white max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-purple-600/10 rounded-lg" />
          <div className="relative z-10">
            <DialogHeader className="mb-6">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Contract Details: {selectedContract?.title}
              </DialogTitle>
              <DialogDescription className="text-gray-300 mt-2">
                View contract information, documents, and manage files
              </DialogDescription>
            </DialogHeader>
            
            {selectedContract && (
              <div className="space-y-6">
              {/* Contract Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Contract Type</p>
                  <p className="text-white font-medium">{selectedContract.type}</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Status</p>
                  <Badge className={`${
                    selectedContract.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  } border-0`}>
                    {selectedContract.status}
                  </Badge>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Total Value</p>
                  <p className="text-green-400 font-medium">{formatCurrency(selectedContract.value)}</p>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/10 hover:border-purple-500/30 transition-all duration-300">
                  <p className="text-gray-400 text-sm mb-1">Duration</p>
                  <p className="text-white font-medium">{selectedContract.startDate} - {selectedContract.endDate}</p>
                </div>
              </div>
              
              {/* Contract Documents */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-medium text-white">Contract Documents</h4>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                  >
                    <FilePlus className="w-4 h-4 mr-1" />
                    Add Document
                  </Button>
                </div>
                
                <div className="space-y-2">
                  {/* Main Contract */}
                  <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-10 h-10 text-red-400" />
                        <div>
                          <p className="text-white font-medium">Main Contract Agreement</p>
                          <p className="text-gray-400 text-sm">Signed on {selectedContract.signingDate || 'Pending'}</p>
                          <p className="text-gray-500 text-xs">PDF • 2.5 MB • Version 1.0</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        {selectedContract.signed ? (
                          <Badge className="bg-green-500/20 text-green-400 border-0">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Signed
                          </Badge>
                        ) : (
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-0">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            Awaiting Signature
                          </Badge>
                        )}
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Additional Documents */}
                  <div className="p-4 rounded-lg bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-blue-400" />
                        <div>
                          <p className="text-white font-medium">Terms & Conditions</p>
                          <p className="text-gray-500 text-xs">PDF • 456 KB</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <ImageIcon className="w-8 h-8 text-green-400" />
                        <div>
                          <p className="text-white font-medium">Brand Guidelines</p>
                          <p className="text-gray-500 text-xs">PNG • 1.8 MB</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Link2 className="w-8 h-8 text-purple-400" />
                        <div>
                          <p className="text-white font-medium">Contract Portal</p>
                          <p className="text-gray-500 text-xs">https://contracts.gtpay.com/view/12345</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Contract Details */}
              {selectedContract.clauses && (
                <div className="p-4 rounded-lg bg-gray-800">
                  <p className="text-gray-400 text-sm mb-2">Key Clauses</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedContract.clauses.map((clause: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="border-gray-700 text-gray-300">
                        {clause}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Payment Schedule */}
              <div className="p-4 rounded-lg bg-gray-800">
                <h4 className="text-lg font-medium text-white mb-3">Payment Schedule</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded bg-gray-900">
                    <div>
                      <p className="text-white font-medium">Monthly Payment</p>
                      <p className="text-gray-400 text-sm">Due on 1st of each month</p>
                    </div>
                    <p className="text-green-400 font-medium">
                      {formatCurrency(selectedContract.monthlyValue || selectedContract.quarterlyValue || 0)}
                    </p>
                  </div>
                  {selectedContract.nextPayment && (
                    <div className="flex items-center justify-between p-3 rounded bg-gray-900">
                      <div>
                        <p className="text-white font-medium">Next Payment</p>
                        <p className="text-gray-400 text-sm">{selectedContract.nextPayment}</p>
                      </div>
                      <Badge className="bg-blue-500/20 text-blue-400 border-0">Upcoming</Badge>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewContractModal(false)} className="border-gray-700 text-gray-300">
              Close
            </Button>
            {!selectedContract?.signed && (
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <FileSignature className="w-4 h-4 mr-1" />
                Sign Contract
              </Button>
            )}
          </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      {/* View All Transactions Modal */}
      <Dialog open={viewTransactionsModal} onOpenChange={setViewTransactionsModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>All Transactions - {member.gamerName}</DialogTitle>
            <DialogDescription className="text-gray-400">
              Complete transaction history and financial records
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Filter and Search */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input 
                  placeholder="Search transactions..." 
                  className="bg-gray-800 border-gray-700 text-white"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px] bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-800">
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="salary">Salary</SelectItem>
                  <SelectItem value="bonus">Bonus</SelectItem>
                  <SelectItem value="reimbursement">Reimbursement</SelectItem>
                  <SelectItem value="deduction">Deduction</SelectItem>
                  <SelectItem value="advance">Advance</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px] bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-800">
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Transaction Stats */}
            <div className="grid grid-cols-5 gap-4">
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Total Transactions</p>
                <p className="text-2xl font-bold text-white">156</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Total Paid</p>
                <p className="text-2xl font-bold text-green-400">{formatCurrency(45500)}</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Pending</p>
                <p className="text-2xl font-bold text-yellow-400">{formatCurrency(2500)}</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Average Payment</p>
                <p className="text-2xl font-bold text-blue-400">{formatCurrency(3250)}</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800">
                <p className="text-gray-400 text-sm mb-1">Next Payment</p>
                <p className="text-lg font-bold text-white">Jul 1, 2024</p>
              </div>
            </div>
            
            {/* Transaction List */}
            <div className="space-y-2">
              {/* Extended transaction list */}
              {[
                { type: 'salary', description: 'Monthly Salary', date: 'Jun 1, 2024', method: 'Direct Deposit', amount: 5000, status: 'completed' },
                { type: 'bonus', description: 'Performance Bonus', date: 'May 28, 2024', method: 'Goal Achievement', amount: 500, status: 'completed' },
                { type: 'tournament', description: 'Tournament Prize', date: 'Processing', method: 'Competition Win', amount: 2500, status: 'pending' },
                { type: 'reimbursement', description: 'Equipment Reimbursement', date: 'May 15, 2024', method: 'Gaming Headset', amount: 250, status: 'completed' },
                { type: 'deduction', description: 'Advance Repayment', date: 'May 1, 2024', method: 'Salary Deduction', amount: -300, status: 'completed' },
                { type: 'salary', description: 'Monthly Salary', date: 'May 1, 2024', method: 'Direct Deposit', amount: 5000, status: 'completed' },
                { type: 'bonus', description: 'Tournament Bonus', date: 'Apr 25, 2024', method: '3rd Place Finish', amount: 1000, status: 'completed' },
                { type: 'reimbursement', description: 'Travel Expenses', date: 'Apr 20, 2024', method: 'Tournament Travel', amount: 450, status: 'completed' },
              ].map((transaction, index) => (
                <div key={index} className="p-4 rounded-lg bg-gray-800 hover:bg-gray-800/80 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === 'salary' ? 'bg-green-500/20' :
                        transaction.type === 'bonus' ? 'bg-purple-500/20' :
                        transaction.type === 'tournament' ? 'bg-yellow-500/20' :
                        transaction.type === 'reimbursement' ? 'bg-blue-500/20' :
                        'bg-red-500/20'
                      }`}>
                        {transaction.type === 'salary' && <ArrowDownLeft className="w-6 h-6 text-green-400" />}
                        {transaction.type === 'bonus' && <Gift className="w-6 h-6 text-purple-400" />}
                        {transaction.type === 'tournament' && <Trophy className="w-6 h-6 text-yellow-400" />}
                        {transaction.type === 'reimbursement' && <RefreshCw className="w-6 h-6 text-blue-400" />}
                        {transaction.type === 'deduction' && <ArrowUpRight className="w-6 h-6 text-red-400" />}
                      </div>
                      <div>
                        <p className="text-white font-medium">{transaction.description}</p>
                        <p className="text-gray-400 text-sm">{transaction.date} • {transaction.method}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-lg ${
                        transaction.amount > 0 
                          ? transaction.type === 'bonus' ? 'text-purple-400' : 
                            transaction.type === 'tournament' ? 'text-yellow-400' :
                            transaction.type === 'reimbursement' ? 'text-blue-400' :
                            'text-green-400'
                          : 'text-red-400'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}{formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <Badge className={`${
                        transaction.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      } border-0`}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewTransactionsModal(false)} className="border-gray-700 text-gray-300">
              Close
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <Download className="w-4 h-4 mr-1" />
              Export Transactions
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Transaction Modal */}
      <Dialog open={newTransactionModal} onOpenChange={setNewTransactionModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-xl">
          <DialogHeader>
            <DialogTitle>Create New Transaction</DialogTitle>
            <DialogDescription className="text-gray-400">
              Add a new financial transaction for {member.gamerName}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Transaction Type</Label>
              <Select>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-800">
                  <SelectItem value="salary">Salary Payment</SelectItem>
                  <SelectItem value="bonus">Performance Bonus</SelectItem>
                  <SelectItem value="tournament">Tournament Prize</SelectItem>
                  <SelectItem value="reimbursement">Reimbursement</SelectItem>
                  <SelectItem value="advance">Advance Payment</SelectItem>
                  <SelectItem value="deduction">Deduction</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Amount</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input 
                  type="number" 
                  placeholder="0.00" 
                  className="bg-gray-800 border-gray-700 text-white pl-10"
                />
              </div>
            </div>
            
            <div>
              <Label>Payment Method</Label>
              <Select>
                <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-gray-800">
                  <SelectItem value="direct">Direct Deposit</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>Processing Date</Label>
              <Input type="date" className="bg-gray-800 border-gray-700 text-white" />
            </div>
            
            <div>
              <Label>Description</Label>
              <Textarea 
                placeholder="Transaction details..."
                className="bg-gray-800 border-gray-700 text-white"
                rows={3}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox className="border-gray-700" />
              <Label>Send notification to member</Label>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewTransactionModal(false)} className="border-gray-700 text-gray-300">
              Cancel
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Transaction Created",
                  description: "New transaction has been added successfully",
                });
                setNewTransactionModal(false);
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              Create Transaction
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Attendance Approval Modal */}
      <Dialog open={attendanceApprovalModal} onOpenChange={setAttendanceApprovalModal}>
        <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-3xl">
          <DialogHeader>
            <DialogTitle>Manage Attendance for {member.gamerName}</DialogTitle>
            <DialogDescription className="text-gray-400">
              Review and approve attendance records, adjust work hours, and manage check-ins
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {/* Pending Approvals */}
            <div>
              <Label className="mb-2">Pending Approvals</Label>
              <div className="space-y-2">
                <div className="p-4 rounded-lg bg-gray-800 border border-yellow-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-400" />
                      <span className="font-medium text-white">Late Check-in Request</span>
                    </div>
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-0">Pending</Badge>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">
                    Checked in at 10:30 AM instead of 9:00 AM - Reason: Traffic delay
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/20">
                      <XCircle className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Current Week Attendance */}
            <div>
              <Label className="mb-2">This Week's Attendance</Label>
              <div className="space-y-2">
                {[
                  { day: 'Monday', date: '26 Jun', checkIn: '9:00 AM', checkOut: '5:30 PM', hours: 8.5, status: 'approved' },
                  { day: 'Tuesday', date: '27 Jun', checkIn: '9:15 AM', checkOut: '5:00 PM', hours: 7.2, status: 'approved' },
                  { day: 'Wednesday', date: '28 Jun', checkIn: '9:00 AM', checkOut: 'Active', hours: 3.5, status: 'active' },
                  { day: 'Thursday', date: '29 Jun', checkIn: '-', checkOut: '-', hours: 0, status: 'future' },
                  { day: 'Friday', date: '30 Jun', checkIn: '-', checkOut: '-', hours: 0, status: 'future' }
                ].map((record, index) => (
                  <div key={index} className="p-3 rounded-lg bg-gray-800 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-white font-medium">{record.day}</p>
                        <p className="text-gray-500 text-xs">{record.date}</p>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <p className="text-gray-500 text-xs">Check In</p>
                          <p className={record.checkIn === '-' ? 'text-gray-600' : 'text-gray-300'}>
                            {record.checkIn}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Check Out</p>
                          <p className={
                            record.checkOut === 'Active' ? 'text-green-400' : 
                            record.checkOut === '-' ? 'text-gray-600' : 'text-gray-300'
                          }>
                            {record.checkOut}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs">Hours</p>
                          <p className="text-white font-medium">{record.hours}h</p>
                        </div>
                      </div>
                    </div>
                    {record.status === 'approved' && (
                      <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                        <Edit className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Manual Adjustment */}
            <div>
              <Label>Manual Time Adjustment</Label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                <div>
                  <Label className="text-xs text-gray-500">Date</Label>
                  <Input type="date" className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Check In</Label>
                  <Input type="time" className="bg-gray-800 border-gray-700 text-white" />
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Check Out</Label>
                  <Input type="time" className="bg-gray-800 border-gray-700 text-white" />
                </div>
              </div>
              <Textarea 
                placeholder="Reason for adjustment..."
                className="bg-gray-800 border-gray-700 text-white mt-2"
                rows={2}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setAttendanceApprovalModal(false)} className="border-gray-700 text-gray-300">
              Close
            </Button>
            <Button 
              onClick={() => {
                toast({
                  title: "Attendance Updated",
                  description: "Attendance records have been updated successfully",
                });
                setAttendanceApprovalModal(false);
              }}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white"
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}