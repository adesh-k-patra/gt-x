import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalCard,
  ModalInfoRow,
  ModalDivider,
  ModalActionCard
} from "@/components/ui/modal";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreHorizontal, 
  Eye, 
  Edit, 
  Archive, 
  UserCheck, 
  DollarSign,
  Calendar,
  Mail,
  AlertTriangle,
  Building2,
  Target,
  FileText,
  Wallet,
  LogOut,
  TrendingUp,
  BarChart3,
  CheckCircle,
  Clock,
  UserX,
  UserPlus,
  Award,
  Briefcase,
  Shield,
  Zap,
  Activity,
  Receipt,
  X,
  ChevronRight,
  Hash,
  Phone,
  MapPin,
  Globe,
  FileCheck,
  DollarSignIcon,
  User,
  Info
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Link, useLocation, useNavigate } from "wouter";
import { cn } from "@/lib/utils";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TeamMember {
  id: number;
  gtId: string;
  gamerName?: string;
  realName?: string;
  email: string;
  role: string;
  type: "member" | "brand";
  payType?: "salary" | "hourly" | "contract" | "sponsorship";
  payRate?: number;
  sponsorshipValue?: number;
  status: "active" | "left" | "joining_soon" | "requested";
  joinedDate?: string;
  leftDate?: string;
  expectedJoinDate?: string;
  profileImage?: string;
  lastActive?: string;
  brandLogo?: string;
  brandName?: string;
  contractEnd?: string;
  teams: string[];
  revenue?: number;
  goalsCompleted?: number;
  department?: string;
  location?: string;
  phone?: string;
}

interface Team {
  id: string;
  name: string;
  members: number;
  activeMembers: number;
  revenue: number;
  contractValue: number;
  currentContract?: {
    id: string;
    startDate: string;
    endDate: string;
    value: number;
    status: "active" | "expiring" | "expired";
  };
}

export default function TeamManagementPage() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [memberToArchive, setMemberToArchive] = useState<TeamMember | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [showMyTeams, setShowMyTeams] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const { toast } = useToast();

  // Mock team data with brands and members
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: 1,
      gtId: "GT#42891",
      gamerName: "ProGamer_Alex",
      realName: "Alex Chen",
      email: "alex.chen@example.com",
      role: "Pro Player",
      type: "member",
      payType: "salary",
      payRate: 3200,
      status: "active",
      joinedDate: "2024-01-15",
      lastActive: "2 hours ago",
      teams: ["Alpha Squad", "Tournament Team"],
      revenue: 125000,
      goalsCompleted: 8,
      department: "Competitive",
      location: "Los Angeles, CA",
      phone: "+1 (555) 123-4567"
    },
    {
      id: 2,
      gtId: "BR#12345",
      brandName: "Red Bull Gaming",
      type: "brand",
      email: "contact@redbull-gaming.com",
      role: "Title Sponsor",
      status: "active",
      sponsorshipValue: 250000,
      joinedDate: "2023-06-10",
      teams: ["Alpha Squad", "Content Creators"],
      revenue: 850000,
      contractEnd: "2025-06-10",
      brandLogo: "/logo-placeholder.png",
      location: "New York, NY",
      phone: "+1 (555) 987-6543"
    },
    {
      id: 3,
      gtId: "GT#58392",
      gamerName: "ContentQueen_Sarah",
      realName: "Sarah Kim",
      email: "sarah.kim@example.com",
      role: "Content Creator",
      type: "member",
      payType: "hourly",
      payRate: 30,
      status: "active",
      joinedDate: "2024-02-10",
      lastActive: "1 day ago",
      teams: ["Content Creators"],
      revenue: 45000,
      goalsCompleted: 12,
      department: "Content",
      location: "Austin, TX"
    },
    {
      id: 4,
      gtId: "BR#23456",
      brandName: "Corsair Gaming",
      type: "brand",
      email: "partnerships@corsair.com",
      role: "Gold Sponsor",
      status: "joining_soon",
      sponsorshipValue: 100000,
      expectedJoinDate: "2025-02-01",
      teams: ["Tournament Team"],
      brandLogo: "/logo-placeholder.png",
      location: "Fremont, CA"
    },
    {
      id: 5,
      gtId: "GT#73459",
      gamerName: "TechMaster_Mike",
      realName: "Mike Johnson",
      email: "mike.j@example.com",
      role: "Team Manager",
      type: "member",
      payType: "salary",
      payRate: 4500,
      status: "left",
      joinedDate: "2023-11-20",
      leftDate: "2024-12-31",
      teams: ["Alpha Squad"],
      revenue: 0,
      goalsCompleted: 15,
      department: "Management"
    },
    {
      id: 6,
      gtId: "GT#84921",
      gamerName: "RookieJane",
      realName: "Jane Smith",
      email: "jane.smith@example.com",
      role: "Junior Player",
      type: "member",
      status: "requested",
      teams: ["Academy Team"],
      department: "Academy"
    },
    {
      id: 7,
      gtId: "BR#34567",
      brandName: "Logitech G",
      type: "brand",
      email: "esports@logitech.com",
      role: "Equipment Partner",
      status: "requested",
      sponsorshipValue: 75000,
      teams: ["Alpha Squad", "Academy Team"],
      brandLogo: "/logo-placeholder.png"
    }
  ]);

  // Mock teams data
  const myTeams: Team[] = [
    {
      id: "1",
      name: "Alpha Squad",
      members: 8,
      activeMembers: 7,
      revenue: 1250000,
      contractValue: 500000,
      currentContract: {
        id: "CNT-001",
        startDate: "2024-01-01",
        endDate: "2025-12-31",
        value: 500000,
        status: "active"
      }
    },
    {
      id: "2",
      name: "Content Creators",
      members: 12,
      activeMembers: 10,
      revenue: 380000,
      contractValue: 150000,
      currentContract: {
        id: "CNT-002",
        startDate: "2024-06-01",
        endDate: "2025-05-31",
        value: 150000,
        status: "expiring"
      }
    },
    {
      id: "3",
      name: "Tournament Team",
      members: 5,
      activeMembers: 5,
      revenue: 750000,
      contractValue: 300000,
      currentContract: {
        id: "CNT-003",
        startDate: "2024-03-01",
        endDate: "2025-02-28",
        value: 300000,
        status: "active"
      }
    }
  ];

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.gamerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.realName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.brandName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || member.role.toLowerCase().includes(filterRole.toLowerCase());
    const matchesType = filterType === "all" || member.type === filterType;
    const matchesStatus = filterStatus === "all" || member.status === filterStatus;
    return matchesSearch && matchesRole && matchesType && matchesStatus;
  });

  const stats = [
    {
      title: "Total Members",
      value: teamMembers.filter(m => m.type === "member").length.toString(),
      change: "+3",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Total Brands",
      value: teamMembers.filter(m => m.type === "brand").length.toString(),
      change: "+2",
      icon: Building2,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      title: "Active Teams",
      value: myTeams.length.toString(),
      change: "0",
      icon: Shield,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      title: "Total Revenue",
      value: "$2.38M",
      change: "+18%",
      icon: TrendingUp,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Active</Badge>;
      case "left":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Left</Badge>;
      case "joining_soon":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Joining Soon</Badge>;
      case "requested":
        return <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">Requested</Badge>;
      default:
        return null;
    }
  };

  const getPayTypeBadge = (payType?: string) => {
    if (!payType) return null;
    const colors: Record<string, string> = {
      salary: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      hourly: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      contract: "bg-orange-500/10 text-orange-400 border-orange-500/20",
      sponsorship: "bg-green-500/10 text-green-400 border-green-500/20"
    };
    return <Badge className={colors[payType] || ""}>{payType}</Badge>;
  };

  const handleArchiveMember = async () => {
    if (!memberToArchive) return;
    
    try {
      await apiRequest("PATCH", `/api/admin/team/${memberToArchive.id}`, {
        status: "archived"
      });
      
      setTeamMembers(prev => prev.map(m => 
        m.id === memberToArchive.id ? { ...m, status: "left" as const } : m
      ));
      
      toast({
        title: "Member Archived",
        description: `${memberToArchive.realName || memberToArchive.brandName} has been archived successfully.`
      });
      
      setMemberToArchive(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to archive member",
        variant: "destructive"
      });
    }
  };

  const handleAddMember = async () => {
    toast({
      title: "Member Invited",
      description: "Invitation sent successfully"
    });
    setIsAddMemberOpen(false);
  };

  const handleApproveRequest = (member: TeamMember) => {
    toast({
      title: "Request Approved",
      description: `${member.type === "brand" ? member.brandName : member.realName || member.gamerName} has been approved`
    });
    setTeamMembers(prev => prev.map(m => 
      m.id === member.id ? { ...m, status: "active" as const } : m
    ));
  };

  const handleRejectRequest = (member: TeamMember) => {
    toast({
      title: "Request Rejected",
      description: `${member.type === "brand" ? member.brandName : member.realName || member.gamerName} has been rejected`
    });
    setTeamMembers(prev => prev.filter(m => m.id !== member.id));
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-800">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Users className="w-10 h-10 text-blue-400" />
                Team Management
              </h1>
              <p className="text-gray-400 text-lg">Manage team members, brands, and partnerships</p>
            </div>
            <div className="flex gap-3">
              <Button 
                variant="outline"
                className="bg-white/5 hover:bg-white/10 text-white border-white/10"
                onClick={() => setShowMyTeams(true)}
              >
                <Shield className="w-4 h-4 mr-2" />
                My Teams
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setIsAddMemberOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Member/Brand
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={cn("p-3 rounded-xl", stat.bgColor)}>
                    <stat.icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Team Analytics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Trends */}
          <Card className="bg-gray-900/50 border-gray-800 lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Team Performance Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <Line
                  data={{
                    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
                    datasets: [
                      {
                        label: "Team Productivity",
                        data: [85, 88, 87, 90, 92, 95],
                        borderColor: "rgb(59, 130, 246)",
                        backgroundColor: "rgba(59, 130, 246, 0.1)",
                        tension: 0.4,
                        fill: true,
                      },
                      {
                        label: "Goal Completion",
                        data: [78, 82, 80, 85, 88, 91],
                        borderColor: "rgb(34, 197, 94)",
                        backgroundColor: "rgba(34, 197, 94, 0.1)",
                        tension: 0.4,
                        fill: true,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        labels: { color: "white" },
                      },
                    },
                    scales: {
                      x: {
                        grid: { color: "rgba(255, 255, 255, 0.1)" },
                        ticks: { color: "white" },
                      },
                      y: {
                        grid: { color: "rgba(255, 255, 255, 0.1)" },
                        ticks: { color: "white" },
                      },
                    },
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Team Composition */}
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-400" />
                Team Composition
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <Doughnut
                  data={{
                    labels: ["Players", "Content Creators", "Coaches", "Staff", "Brands"],
                    datasets: [
                      {
                        data: [
                          teamMembers.filter(m => m.type === "member" && m.role === "Player").length || 12,
                          teamMembers.filter(m => m.type === "member" && m.role === "Content Creator").length || 8,
                          teamMembers.filter(m => m.type === "member" && m.role === "Coach").length || 3,
                          teamMembers.filter(m => m.type === "member" && m.role === "Staff").length || 5,
                          teamMembers.filter(m => m.type === "brand").length || 4,
                        ],
                        backgroundColor: [
                          "rgba(59, 130, 246, 0.8)",
                          "rgba(34, 197, 94, 0.8)",
                          "rgba(251, 191, 36, 0.8)",
                          "rgba(168, 85, 247, 0.8)",
                          "rgba(239, 68, 68, 0.8)",
                        ],
                        borderColor: [
                          "rgb(59, 130, 246)",
                          "rgb(34, 197, 94)",
                          "rgb(251, 191, 36)",
                          "rgb(168, 85, 247)",
                          "rgb(239, 68, 68)",
                        ],
                        borderWidth: 2,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: { color: "white", padding: 20 },
                      },
                    },
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity & Revenue Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Member Activity Levels */}
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-400" />
                Member Activity Levels
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[250px]">
                <Bar
                  data={{
                    labels: ["Phoenix", "Viper", "Shadow", "Nova", "Blaze", "Frost"],
                    datasets: [
                      {
                        label: "Weekly Activity Score",
                        data: [92, 88, 95, 78, 85, 90],
                        backgroundColor: "rgba(59, 130, 246, 0.8)",
                        borderColor: "rgb(59, 130, 246)",
                        borderWidth: 1,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      x: {
                        grid: { display: false },
                        ticks: { color: "white", maxRotation: 45, minRotation: 45 },
                      },
                      y: {
                        grid: { color: "rgba(255, 255, 255, 0.1)" },
                        ticks: { color: "white" },
                      },
                    },
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Member Type */}
          <Card className="bg-gray-900/50 border-gray-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-400" />
                Revenue Contribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  {[
                    { type: "Players", amount: "$125,000", percentage: 45, color: "bg-blue-500" },
                    { type: "Content Creators", amount: "$85,000", percentage: 30, color: "bg-green-500" },
                    { type: "Brand Sponsors", amount: "$45,000", percentage: 16, color: "bg-yellow-500" },
                    { type: "Other", amount: "$25,000", percentage: 9, color: "bg-purple-500" },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">{item.type}</span>
                        <span className="text-white font-medium">{item.amount}</span>
                      </div>
                      <div className="relative w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`absolute top-0 left-0 h-full ${item.color} transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-4 border-t border-gray-800">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Revenue</span>
                    <span className="text-2xl font-bold text-white">$280,000</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions & Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border-blue-700/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-600/20 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Performance Trend</p>
                  <p className="text-xl font-bold text-white">+12.5%</p>
                  <p className="text-xs text-blue-400">vs last month</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900/20 to-green-800/20 border-green-700/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-600/20 rounded-lg">
                  <Target className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Goals Achieved</p>
                  <p className="text-xl font-bold text-white">87%</p>
                  <p className="text-xs text-green-400">23 of 26 goals</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/20 border-yellow-700/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-yellow-600/20 rounded-lg">
                  <Clock className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Avg Response Time</p>
                  <p className="text-xl font-bold text-white">2.4 hrs</p>
                  <p className="text-xs text-yellow-400">-35% improvement</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search by name, email, or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-white placeholder-gray-500"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40 bg-gray-900 border-gray-800 text-white">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="member">Members Only</SelectItem>
              <SelectItem value="brand">Brands Only</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40 bg-gray-900 border-gray-800 text-white">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="left">Left</SelectItem>
              <SelectItem value="joining_soon">Joining Soon</SelectItem>
              <SelectItem value="requested">Requested</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-40 bg-gray-900 border-gray-800 text-white">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="player">Players</SelectItem>
              <SelectItem value="creator">Content Creators</SelectItem>
              <SelectItem value="manager">Managers</SelectItem>
              <SelectItem value="sponsor">Sponsors</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Team Members & Brands List */}
        <div className="space-y-4">
          {filteredMembers.map((member) => (
            <Card 
              key={member.id}
              className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all cursor-pointer"
              onClick={() => navigate(`/admin/team/member/${member.id}`)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {member.type === "brand" ? (
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                    ) : (
                      <Avatar className="w-16 h-16 border-2 border-gray-700">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-lg font-semibold">
                          {member.realName?.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold text-white">
                          {member.type === "brand" ? member.brandName : member.realName}
                        </h3>
                        {getStatusBadge(member.status)}
                        {member.type === "brand" ? (
                          <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">Brand</Badge>
                        ) : (
                          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Member</Badge>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-2">
                        {member.gtId} • {member.role} • {member.email}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        {member.type === "member" && member.gamerName && (
                          <span className="text-gray-500">@{member.gamerName}</span>
                        )}
                        {member.teams.length > 0 && (
                          <span className="text-gray-500">
                            Teams: {member.teams.join(", ")}
                          </span>
                        )}
                        {member.location && (
                          <span className="text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {member.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    {member.type === "brand" ? (
                      <>
                        <p className="text-sm text-gray-400">Sponsorship Value</p>
                        <p className="text-2xl font-bold text-white">
                          ${member.sponsorshipValue?.toLocaleString()}
                        </p>
                        {member.contractEnd && (
                          <p className="text-sm text-gray-500 mt-1">
                            Contract ends: {new Date(member.contractEnd).toLocaleDateString()}
                          </p>
                        )}
                      </>
                    ) : (
                      <>
                        {member.payType && member.payRate && (
                          <>
                            <p className="text-sm text-gray-400">Pay Rate</p>
                            <p className="text-2xl font-bold text-white">
                              ${member.payRate.toLocaleString()}/{member.payType === 'hourly' ? 'hr' : 'mo'}
                            </p>
                            {getPayTypeBadge(member.payType)}
                          </>
                        )}
                      </>
                    )}
                    
                    <div className="flex items-center gap-2 mt-4">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle edit
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMemberToArchive(member);
                        }}
                      >
                        <Archive className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Member Modal */}
        <Modal open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <UserPlus className="w-6 h-6 text-blue-400" />
                Add New Team Member or Brand
              </ModalTitle>
              <ModalDescription>
                Invite a new member or add a brand partnership
              </ModalDescription>
            </ModalHeader>
            
            <ModalBody className="space-y-6">
              <Tabs defaultValue="member" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                  <TabsTrigger value="member">Team Member</TabsTrigger>
                  <TabsTrigger value="brand">Brand Partner</TabsTrigger>
                </TabsList>
                
                <TabsContent value="member" className="space-y-4 mt-4">
                  <ModalCard>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-400">Real Name</Label>
                        <Input 
                          placeholder="John Doe"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label className="text-gray-400">Gamer Name</Label>
                        <Input 
                          placeholder="ProGamer123"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  </ModalCard>
                  
                  <ModalCard>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-gray-400">Email</Label>
                        <Input 
                          type="email"
                          placeholder="member@example.com"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label className="text-gray-400">Phone</Label>
                        <Input 
                          placeholder="+1 (555) 123-4567"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  </ModalCard>
                  
                  <ModalCard>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-400">Role</Label>
                        <Select>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue placeholder="Select role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="player">Pro Player</SelectItem>
                            <SelectItem value="creator">Content Creator</SelectItem>
                            <SelectItem value="manager">Manager</SelectItem>
                            <SelectItem value="analyst">Analyst</SelectItem>
                            <SelectItem value="coach">Coach</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-gray-400">Department</Label>
                        <Select>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="competitive">Competitive</SelectItem>
                            <SelectItem value="content">Content</SelectItem>
                            <SelectItem value="management">Management</SelectItem>
                            <SelectItem value="academy">Academy</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </ModalCard>
                </TabsContent>
                
                <TabsContent value="brand" className="space-y-4 mt-4">
                  <ModalCard>
                    <div className="space-y-4">
                      <div>
                        <Label className="text-gray-400">Brand Name</Label>
                        <Input 
                          placeholder="Acme Gaming Co."
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div>
                        <Label className="text-gray-400">Contact Email</Label>
                        <Input 
                          type="email"
                          placeholder="contact@brand.com"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  </ModalCard>
                  
                  <ModalCard>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-gray-400">Partnership Type</Label>
                        <Select>
                          <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="title">Title Sponsor</SelectItem>
                            <SelectItem value="gold">Gold Sponsor</SelectItem>
                            <SelectItem value="silver">Silver Sponsor</SelectItem>
                            <SelectItem value="equipment">Equipment Partner</SelectItem>
                            <SelectItem value="media">Media Partner</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-gray-400">Sponsorship Value</Label>
                        <Input 
                          type="number"
                          placeholder="100000"
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>
                  </ModalCard>
                </TabsContent>
              </Tabs>
            </ModalBody>
            
            <ModalFooter>
              <Button variant="outline" onClick={() => setIsAddMemberOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddMember} className="bg-blue-600 hover:bg-blue-700">
                Send Invitation
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Archive Member Modal */}
        <Modal open={!!memberToArchive} onOpenChange={() => setMemberToArchive(null)}>
          <ModalContent>
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-orange-400" />
                Archive {memberToArchive?.type === 'brand' ? 'Brand' : 'Member'}
              </ModalTitle>
              <ModalDescription>
                This action will archive the {memberToArchive?.type === 'brand' ? 'brand partnership' : 'team member'}
              </ModalDescription>
            </ModalHeader>
            
            <ModalBody>
              <ModalCard color="orange">
                <p className="text-white">
                  Are you sure you want to archive <strong>{memberToArchive?.realName || memberToArchive?.brandName}</strong>?
                </p>
                <p className="text-gray-300 text-sm mt-2">
                  They will be moved to the archived list and marked as inactive.
                </p>
              </ModalCard>
            </ModalBody>
            
            <ModalFooter>
              <Button variant="outline" onClick={() => setMemberToArchive(null)}>
                Cancel
              </Button>
              <Button 
                onClick={handleArchiveMember} 
                className="bg-orange-600 hover:bg-orange-700"
              >
                Archive {memberToArchive?.type === 'brand' ? 'Brand' : 'Member'}
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* My Teams Modal */}
        <Modal open={showMyTeams} onOpenChange={setShowMyTeams}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2 text-2xl">
                <Shield className="w-7 h-7 text-blue-400" />
                My Teams
              </ModalTitle>
              <ModalDescription>
                View and manage your teams, contracts, and performance
              </ModalDescription>
            </ModalHeader>
            
            <ModalBody className="space-y-4 max-h-[70vh] overflow-y-auto">
              {myTeams.map((team) => (
                <Card 
                  key={team.id}
                  className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all cursor-pointer"
                  onClick={() => setSelectedTeam(team)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">{team.name}</h3>
                        <div className="flex items-center gap-6 text-sm">
                          <span className="text-gray-400 flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {team.activeMembers}/{team.members} active members
                          </span>
                          <span className="text-gray-400 flex items-center gap-1">
                            <TrendingUp className="w-4 h-4" />
                            ${(team.revenue / 1000).toFixed(0)}k revenue
                          </span>
                          {team.currentContract && (
                            <Badge className={cn(
                              "px-2 py-1",
                              team.currentContract.status === "active" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                              team.currentContract.status === "expiring" ? "bg-orange-500/10 text-orange-400 border-orange-500/20" :
                              "bg-red-500/10 text-red-400 border-red-500/20"
                            )}>
                              Contract {team.currentContract.status}
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <FileText className="w-4 h-4 mr-2" />
                          View Contract
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Receipt className="w-4 h-4 mr-2" />
                          Create Bill
                        </Button>
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <Target className="w-4 h-4 mr-2" />
                          Add Goal
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-400 hover:text-red-300">
                          <LogOut className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Team Members Preview */}
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-sm text-gray-400 mb-2">Active Members:</p>
                      <div className="flex -space-x-2">
                        {teamMembers
                          .filter(m => m.teams.includes(team.name) && m.status === "active")
                          .slice(0, 8)
                          .map((member) => (
                            <Avatar key={member.id} className="w-8 h-8 border-2 border-gray-800">
                              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-xs">
                                {member.type === "brand" ? "B" : member.realName?.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                        {teamMembers.filter(m => m.teams.includes(team.name) && m.status === "active").length > 8 && (
                          <div className="w-8 h-8 rounded-full bg-gray-700 border-2 border-gray-800 flex items-center justify-center">
                            <span className="text-xs text-gray-400">
                              +{teamMembers.filter(m => m.teams.includes(team.name) && m.status === "active").length - 8}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </ModalBody>
            
            <ModalFooter>
              <Button variant="outline" onClick={() => setShowMyTeams(false)}>
                Close
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Member/Brand Details Modal */}
        {selectedMember && (
          <Modal open={!!selectedMember} onOpenChange={() => setSelectedMember(null)}>
            <ModalContent size="xl">
              <ModalHeader>
                <ModalTitle className="flex items-center gap-2 text-2xl">
                  {selectedMember.type === "brand" ? (
                    <Building2 className="w-7 h-7 text-purple-400" />
                  ) : (
                    <User className="w-7 h-7 text-blue-400" />
                  )}
                  {selectedMember.type === "brand" ? selectedMember.brandName : selectedMember.realName}
                </ModalTitle>
                <ModalDescription>
                  {selectedMember.gtId} • {selectedMember.role}
                </ModalDescription>
              </ModalHeader>
              
              <ModalBody className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <ModalCard color="blue">
                    <p className="text-gray-400 text-sm mb-1">Status</p>
                    {getStatusBadge(selectedMember.status)}
                  </ModalCard>
                  <ModalCard color="green">
                    <p className="text-gray-400 text-sm mb-1">Revenue Generated</p>
                    <p className="text-white font-bold text-xl">
                      ${selectedMember.revenue?.toLocaleString() || "0"}
                    </p>
                  </ModalCard>
                  <ModalCard color="purple">
                    <p className="text-gray-400 text-sm mb-1">
                      {selectedMember.type === "brand" ? "Partnership Since" : "Member Since"}
                    </p>
                    <p className="text-white font-medium">
                      {selectedMember.joinedDate ? new Date(selectedMember.joinedDate).toLocaleDateString() : "N/A"}
                    </p>
                  </ModalCard>
                </div>
                
                <ModalCard>
                  <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-400" />
                    Contact Information
                  </h3>
                  <div className="space-y-2">
                    <ModalInfoRow label="Email" value={selectedMember.email} />
                    {selectedMember.phone && <ModalInfoRow label="Phone" value={selectedMember.phone} />}
                    {selectedMember.location && <ModalInfoRow label="Location" value={selectedMember.location} />}
                  </div>
                </ModalCard>
                
                <ModalCard>
                  <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    Teams & Performance
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-gray-400 text-sm mb-2">Active Teams</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedMember.teams.map((team) => (
                          <Badge key={team} className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                            {team}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    {selectedMember.type === "member" && selectedMember.goalsCompleted !== undefined && (
                      <ModalInfoRow label="Goals Completed" value={selectedMember.goalsCompleted.toString()} />
                    )}
                  </div>
                </ModalCard>
                
                {selectedMember.type === "brand" ? (
                  <ModalCard>
                    <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-400" />
                      Sponsorship Details
                    </h3>
                    <div className="space-y-2">
                      <ModalInfoRow label="Sponsorship Value" value={`$${selectedMember.sponsorshipValue?.toLocaleString()}`} />
                      {selectedMember.contractEnd && (
                        <ModalInfoRow label="Contract End Date" value={new Date(selectedMember.contractEnd).toLocaleDateString()} />
                      )}
                    </div>
                  </ModalCard>
                ) : (
                  <ModalCard>
                    <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                      <Wallet className="w-5 h-5 text-green-400" />
                      Compensation
                    </h3>
                    <div className="space-y-2">
                      {selectedMember.payType && (
                        <>
                          <ModalInfoRow label="Payment Type" value={getPayTypeBadge(selectedMember.payType)} />
                          <ModalInfoRow 
                            label="Pay Rate" 
                            value={`$${selectedMember.payRate?.toLocaleString()}/${selectedMember.payType === 'hourly' ? 'hr' : 'mo'}`} 
                          />
                        </>
                      )}
                    </div>
                  </ModalCard>
                )}
              </ModalBody>
              
              <ModalFooter>
                <Button variant="outline" onClick={() => setSelectedMember(null)}>
                  Close
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Link href={`/admin/member-profile/${selectedMember.id}`}>
                    View Full Profile
                  </Link>
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}