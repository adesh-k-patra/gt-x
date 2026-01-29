import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  MapPin,
  Filter,
  Download,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  UserCheck,
  UserX,
  Timer,
  LogIn,
  LogOut,
  MoreHorizontal,
  Activity,
  Award,
  Target,
  Zap,
  Shield,
  Coffee,
  Heart,
  Brain,
  Wifi,
  WifiOff,
  BarChart3,
  PieChart,
  LineChart,
  Gauge,
  ThermometerSun,
  Building2,
  Home,
  Globe,
  Smartphone,
  AlertTriangle,
  CheckCheck,
  Eye,
  Plus,
  RefreshCw,
  Calendar,
  ChevronRight,
  Sparkles,
  ArrowUp,
  ArrowDown,
  Minus,
  TrendingUpIcon,
  Flame,
  Crown,
  Settings,
  SunIcon,
  Moon,
  CloudRain,
  Video
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { format } from "date-fns";
import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, LineChart as ReLineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart, ScatterChart, Scatter } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function EnhancedAttendancePage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState("overview");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [showMarkAttendance, setShowMarkAttendance] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("week");
  const [showEmployeeDetails, setShowEmployeeDetails] = useState(false);
  const { toast } = useToast();
  
  // Enhanced real-time stats
  const realtimeStats = {
    totalEmployees: 156,
    present: 142,
    absent: 8,
    onLeave: 6,
    remote: 38,
    office: 104,
    avgCheckInTime: "9:05 AM",
    productivity: 94.5,
    activeNow: 89,
    inMeeting: 23,
    onBreak: 12,
    focusTime: "5.2h avg"
  };

  // Department breakdown
  const departmentStats = [
    { name: "Gaming", total: 45, present: 42, productivity: 96 },
    { name: "Content", total: 32, present: 30, productivity: 94 },
    { name: "Marketing", total: 28, present: 26, productivity: 92 },
    { name: "Operations", total: 25, present: 23, productivity: 95 },
    { name: "Analytics", total: 26, present: 21, productivity: 91 }
  ];

  // Time distribution data
  const timeDistribution = [
    { time: "6 AM", checkIns: 2, checkOuts: 0 },
    { time: "7 AM", checkIns: 8, checkOuts: 0 },
    { time: "8 AM", checkIns: 45, checkOuts: 0 },
    { time: "9 AM", checkIns: 68, checkOuts: 0 },
    { time: "10 AM", checkIns: 15, checkOuts: 0 },
    { time: "11 AM", checkIns: 4, checkOuts: 0 },
    { time: "12 PM", checkIns: 2, checkOuts: 5 },
    { time: "1 PM", checkIns: 8, checkOuts: 3 },
    { time: "2 PM", checkIns: 3, checkOuts: 2 },
    { time: "3 PM", checkIns: 1, checkOuts: 8 },
    { time: "4 PM", checkIns: 0, checkOuts: 15 },
    { time: "5 PM", checkIns: 0, checkOuts: 52 },
    { time: "6 PM", checkIns: 0, checkOuts: 45 },
    { time: "7 PM", checkIns: 0, checkOuts: 12 }
  ];

  // Enhanced heatmap data with proper structure
  const generateHeatmapData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data: any[] = [];
    
    days.forEach((day, dayIndex) => {
      hours.forEach((hour) => {
        // Generate realistic attendance patterns
        let value = 0;
        if (dayIndex < 5) { // Weekdays
          if (hour >= 8 && hour <= 18) {
            value = 70 + Math.random() * 30;
            if (hour >= 9 && hour <= 11) value = 85 + Math.random() * 15; // Peak morning
            if (hour >= 14 && hour <= 16) value = 80 + Math.random() * 20; // Peak afternoon
          } else if (hour >= 6 && hour < 8) {
            value = 10 + Math.random() * 20; // Early birds
          } else if (hour > 18 && hour <= 21) {
            value = 20 + Math.random() * 30; // Overtime
          }
        } else { // Weekends
          if (hour >= 10 && hour <= 16) {
            value = 15 + Math.random() * 25;
          }
        }
        
        data.push({
          day: dayIndex,
          hour,
          value: Math.round(value),
          dayName: day,
          time: `${hour}:00`
        });
      });
    });
    
    return data;
  };

  const heatmapData = generateHeatmapData();

  // Employee data with enhanced details
  const employees = [
    {
      id: 1,
      name: "Alex Chen",
      role: "Pro Player",
      department: "Gaming",
      checkIn: "09:15 AM",
      checkOut: "06:30 PM",
      status: "present",
      hoursWorked: "9h 15m",
      location: "Gaming Arena",
      productivity: 94,
      avatar: "AC",
      mood: "focused",
      streak: 22,
      ranking: 1
    },
    {
      id: 2,
      name: "Sarah Kim",
      role: "Content Creator",
      department: "Marketing",
      checkIn: "08:55 AM",
      checkOut: "05:45 PM",
      status: "present",
      hoursWorked: "8h 50m",
      location: "Content Studio",
      productivity: 96,
      avatar: "SK",
      mood: "creative",
      streak: 15,
      ranking: 2
    },
    {
      id: 3,
      name: "Marcus Johnson",
      role: "Team Coach",
      department: "Gaming",
      checkIn: "08:30 AM",
      checkOut: null,
      status: "active",
      hoursWorked: "Active",
      location: "Training Room",
      productivity: 91,
      avatar: "MJ",
      mood: "busy",
      streak: 30,
      ranking: 3
    },
    {
      id: 4,
      name: "Emily Davis",
      role: "Community Manager",
      department: "Operations",
      checkIn: null,
      checkOut: null,
      status: "absent",
      hoursWorked: "0h",
      location: "N/A",
      productivity: 0,
      avatar: "ED",
      mood: "away",
      streak: 0,
      ranking: 45
    }
  ];

  // Insights data
  const insights = [
    {
      type: "trend",
      title: "Early Bird Trend",
      description: "25% more employees arriving before 9 AM this week",
      change: "+25%",
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-500/10"
    },
    {
      type: "alert",
      title: "Friday Pattern",
      description: "Historical data shows 15% lower attendance on Fridays",
      change: "-15%",
      icon: AlertCircle,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      type: "achievement",
      title: "Team Milestone",
      description: "95% average attendance maintained for 30 days",
      change: "30 days",
      icon: Award,
      color: "text-blue-600",
      bgColor: "bg-blue-600/10"
    },
    {
      type: "recommendation",
      title: "Optimal Hours",
      description: "Peak productivity observed 10-11 AM & 2-4 PM",
      change: "AI Insight",
      icon: Brain,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    }
  ];

  // Mark attendance data
  const [markAttendanceData, setMarkAttendanceData] = useState({
    employeeId: '',
    action: 'checkin',
    time: format(new Date(), 'HH:mm'),
    date: format(new Date(), 'yyyy-MM-dd'),
    location: 'Main Office',
    notes: '',
    mood: 'productive'
  });

  const handleMarkAttendance = () => {
    if (!markAttendanceData.employeeId) {
      toast({
        title: "Employee Required",
        description: "Please select an employee to mark attendance.",
        variant: "destructive"
      });
      return;
    }

    apiRequest("POST", "/api/admin/attendance/mark", {
      employeeId: markAttendanceData.employeeId,
      action: markAttendanceData.action,
      time: markAttendanceData.time,
      location: markAttendanceData.location,
      notes: markAttendanceData.notes,
      mood: markAttendanceData.mood
    })
      .then(() => {
        toast({
          title: "✓ Attendance Marked",
          description: `${markAttendanceData.action === 'checkin' ? 'Check-in' : 'Check-out'} recorded successfully`,
        });
        setShowMarkAttendance(false);
        // Reset form
        setMarkAttendanceData({
          employeeId: '',
          action: 'checkin',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          date: new Date().toISOString().split('T')[0],
          location: 'office',
          notes: '',
          mood: 'productive'
        });
      })
      .catch(error => {
        toast({
          title: "Attendance Failed",
          description: error.message || "Failed to mark attendance. Please try again.",
          variant: "destructive"
        });
      });
  };

  const getHeatmapColor = (value: number) => {
    if (value === 0) return 'bg-gray-900';
    if (value < 20) return 'bg-blue-900/50';
    if (value < 40) return 'bg-blue-700/70';
    if (value < 60) return 'bg-blue-600';
    if (value < 80) return 'bg-red-600';
    return 'bg-red-500';
  };

  const getMoodIcon = (mood: string) => {
    switch (mood) {
      case 'focused': return <Brain className="w-4 h-4 text-blue-400" />;
      case 'creative': return <Sparkles className="w-4 h-4 text-purple-400" />;
      case 'busy': return <Zap className="w-4 h-4 text-yellow-400" />;
      case 'productive': return <TrendingUp className="w-4 h-4 text-green-400" />;
      default: return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <AdminLayout>
      {/* Enhanced Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
              <div className="relative">
                <Clock className="w-10 h-10 text-purple-400" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-pulse" />
              </div>
              Attendance Management
            </h1>
            <p className="text-gray-400 mt-2">Real-time tracking and analytics for your team</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              className="bg-white/5 hover:bg-white/10 border-white/10"
              onClick={() => window.location.reload()}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-purple-500/25"
              onClick={() => setShowMarkAttendance(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Mark Attendance
            </Button>
          </div>
        </div>

        {/* Live Status Bar */}
        <div className="mt-6 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-gray-400">Live Tracking Active</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400">{format(new Date(), 'EEEE, MMMM d, yyyy • h:mm a')}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <span className="text-gray-400">
              <span className="text-white font-semibold">{realtimeStats.activeNow}</span> employees active now
            </span>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <UserCheck className="w-7 h-7 text-green-400" />
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <ArrowUp className="w-3 h-3 mr-1" />
                +5.2%
              </Badge>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Present Today</p>
              <p className="text-3xl font-bold text-white mt-1">{realtimeStats.present}</p>
              <p className="text-sm text-gray-500 mt-2">
                {Math.round((realtimeStats.present / realtimeStats.totalEmployees) * 100)}% attendance rate
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Gauge className="w-7 h-7 text-purple-400" />
              </div>
              <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                <TrendingUp className="w-3 h-3 mr-1" />
                High
              </Badge>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Productivity Score</p>
              <p className="text-3xl font-bold text-white mt-1">{realtimeStats.productivity}%</p>
              <p className="text-sm text-gray-500 mt-2">
                {realtimeStats.focusTime} focus time
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock className="w-7 h-7 text-blue-400" />
              </div>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                On Time
              </Badge>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Avg Check-in</p>
              <p className="text-3xl font-bold text-white mt-1">{realtimeStats.avgCheckInTime}</p>
              <p className="text-sm text-gray-500 mt-2">
                15 min earlier than usual
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10 hover:border-purple-500/50 transition-all duration-300 group">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-7 h-7 text-red-400" />
              </div>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                {realtimeStats.absent + realtimeStats.onLeave}
              </Badge>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Absent/Leave</p>
              <p className="text-3xl font-bold text-white mt-1">{realtimeStats.absent}</p>
              <p className="text-sm text-gray-500 mt-2">
                +{realtimeStats.onLeave} on leave
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={viewMode} onValueChange={setViewMode} className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="bg-black/40 border border-white/10 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="realtime" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <Activity className="w-4 h-4 mr-2" />
              Real-time
            </TabsTrigger>
            <TabsTrigger value="heatmap" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <ThermometerSun className="w-4 h-4 mr-2" />
              Heatmap
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <LineChart className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="insights" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500">
              <Brain className="w-4 h-4 mr-2" />
              AI Insights
            </TabsTrigger>
          </TabsList>

          {/* Quick Filters */}
          <div className="flex items-center gap-4">
            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
              <SelectTrigger className="w-40 bg-white/5 border-white/10">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="gaming">Gaming</SelectItem>
                <SelectItem value="content">Content</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32 bg-white/5 border-white/10">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">Quarter</SelectItem>
              </SelectContent>
            </Select>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search employees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64 bg-white/5 border-white/10 focus:border-purple-400/50"
              />
            </div>
          </div>
        </div>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Department Performance */}
            <Card className="lg:col-span-2 bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-purple-400" />
                  Department Performance
                </CardTitle>
                <CardDescription>Attendance and productivity by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentStats.map((dept) => (
                    <div key={dept.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium">{dept.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-400">
                            {dept.present}/{dept.total} present
                          </span>
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                            {dept.productivity}% productive
                          </Badge>
                        </div>
                      </div>
                      <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          style={{ width: `${(dept.present / dept.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Insights */}
            <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  Quick Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {insights.slice(0, 3).map((insight, index) => (
                  <div key={index} className={cn(
                    "p-4 rounded-xl border border-white/10",
                    insight.bgColor
                  )}>
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center",
                        insight.bgColor
                      )}>
                        <insight.icon className={cn("w-5 h-5", insight.color)} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-medium text-sm">{insight.title}</h4>
                        <p className="text-gray-400 text-xs mt-1">{insight.description}</p>
                        <span className={cn("text-xs font-semibold mt-2 inline-block", insight.color)}>
                          {insight.change}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Time Distribution Chart */}
          <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-400" />
                Check-in/Check-out Distribution
              </CardTitle>
              <CardDescription>Employee arrival and departure patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={timeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="time" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                        border: '1px solid #333',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="checkIns" fill="#8b5cf6" name="Check-ins" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="checkOuts" fill="#ec4899" name="Check-outs" radius={[8, 8, 0, 0]} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Real-time Tab */}
        <TabsContent value="realtime" className="space-y-6">
          {/* Live Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-purple-400" />
                  Live Activity Feed
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 animate-pulse">
                    LIVE
                  </Badge>
                </CardTitle>
                <CardDescription>Real-time employee check-ins and activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {employees.map((employee) => (
                    <div 
                      key={employee.id}
                      className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
                      onClick={() => {
                        setSelectedEmployee(employee);
                        setShowEmployeeDetails(true);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <Avatar className="w-12 h-12 border-2 border-white/10">
                              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                                {employee.avatar}
                              </AvatarFallback>
                            </Avatar>
                            {employee.status === 'active' && (
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-black animate-pulse" />
                            )}
                          </div>
                          
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-white font-medium">{employee.name}</h4>
                              {employee.ranking <= 3 && (
                                <Crown className={cn(
                                  "w-4 h-4",
                                  employee.ranking === 1 && "text-yellow-400",
                                  employee.ranking === 2 && "text-gray-400",
                                  employee.ranking === 3 && "text-orange-400"
                                )} />
                              )}
                              {employee.streak > 20 && (
                                <div className="flex items-center gap-1 text-xs">
                                  <Flame className="w-3 h-3 text-orange-400" />
                                  <span className="text-orange-400">{employee.streak}</span>
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-gray-400">{employee.role} • {employee.department}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Check-in</p>
                            <p className="text-white font-medium">{employee.checkIn || '--:--'}</p>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-sm text-gray-400">Location</p>
                            <p className="text-white font-medium flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {employee.location}
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-sm text-gray-400">Status</p>
                              <Badge className={cn(
                                "text-xs",
                                employee.status === 'present' && "bg-green-500/20 text-green-400 border-green-500/30",
                                employee.status === 'active' && "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
                                employee.status === 'absent' && "bg-red-500/20 text-red-400 border-red-500/30"
                              )}>
                                {employee.status}
                              </Badge>
                            </div>
                            {getMoodIcon(employee.mood)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Real-time Stats */}
            <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-purple-400" />
                  Live Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Active Now */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">Active Employees</span>
                    <span className="text-white font-semibold">{realtimeStats.activeNow}</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${(realtimeStats.activeNow / realtimeStats.present) * 100}%` }}
                    />
                  </div>
                </div>
                
                {/* In Meeting */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      In Meeting
                    </span>
                    <span className="text-white font-semibold">{realtimeStats.inMeeting}</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                      style={{ width: `${(realtimeStats.inMeeting / realtimeStats.activeNow) * 100}%` }}
                    />
                  </div>
                </div>
                
                {/* On Break */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm flex items-center gap-2">
                      <Coffee className="w-4 h-4" />
                      On Break
                    </span>
                    <span className="text-white font-semibold">{realtimeStats.onBreak}</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
                      style={{ width: `${(realtimeStats.onBreak / realtimeStats.activeNow) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Location Distribution */}
                <div className="pt-4 border-t border-white/10">
                  <h4 className="text-white font-medium mb-4">Location Distribution</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Office
                      </span>
                      <span className="text-white font-semibold">{realtimeStats.office}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm flex items-center gap-2">
                        <Home className="w-4 h-4" />
                        Remote
                      </span>
                      <span className="text-white font-semibold">{realtimeStats.remote}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Enhanced Heatmap Tab */}
        <TabsContent value="heatmap" className="space-y-6">
          <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <ThermometerSun className="w-5 h-5 text-purple-400" />
                Attendance Heatmap
              </CardTitle>
              <CardDescription>Weekly attendance patterns and peak hours visualization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Heatmap Legend */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-400">Low</span>
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 bg-gray-900 rounded" />
                      <div className="w-6 h-6 bg-purple-900/50 rounded" />
                      <div className="w-6 h-6 bg-purple-700/70 rounded" />
                      <div className="w-6 h-6 bg-purple-600 rounded" />
                      <div className="w-6 h-6 bg-purple-500 rounded" />
                      <div className="w-6 h-6 bg-purple-400 rounded" />
                    </div>
                    <span className="text-sm text-gray-400">High</span>
                  </div>
                  
                  <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                    <SelectTrigger className="w-40 bg-white/5 border-white/10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Heatmap Grid */}
                <div className="overflow-x-auto">
                  <div className="min-w-[800px]">
                    {/* Time labels */}
                    <div className="flex items-center mb-2">
                      <div className="w-20" />
                      {Array.from({ length: 24 }, (_, i) => (
                        <div key={i} className="flex-1 text-center text-xs text-gray-500">
                          {i === 0 ? '12am' : i < 12 ? `${i}am` : i === 12 ? '12pm' : `${i-12}pm`}
                        </div>
                      ))}
                    </div>
                    
                    {/* Heatmap rows */}
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dayIndex) => (
                      <div key={day} className="flex items-center mb-1">
                        <div className="w-20 text-sm text-gray-400 font-medium">{day}</div>
                        <div className="flex-1 grid grid-cols-24 gap-1">
                          {Array.from({ length: 24 }, (_, hour) => {
                            const dataPoint = heatmapData.find(d => d.day === dayIndex && d.hour === hour);
                            const value = dataPoint?.value || 0;
                            
                            return (
                              <div
                                key={hour}
                                className={cn(
                                  "aspect-square rounded transition-all duration-200 cursor-pointer hover:scale-110 relative group",
                                  getHeatmapColor(value)
                                )}
                              >
                                {/* Tooltip */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                                  {day} {hour}:00 - {value}% attendance
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Heatmap Insights */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 mb-2">
                      <SunIcon className="w-5 h-5 text-yellow-400" />
                      <h4 className="text-white font-medium">Peak Hours</h4>
                    </div>
                    <p className="text-sm text-gray-400">9-11 AM & 2-4 PM</p>
                    <p className="text-xs text-gray-500 mt-1">Highest productivity periods</p>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 mb-2">
                      <Moon className="w-5 h-5 text-indigo-400" />
                      <h4 className="text-white font-medium">Overtime Pattern</h4>
                    </div>
                    <p className="text-sm text-gray-400">18% work after 6 PM</p>
                    <p className="text-xs text-gray-500 mt-1">Mainly on Tue & Thu</p>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3 mb-2">
                      <CloudRain className="w-5 h-5 text-blue-400" />
                      <h4 className="text-white font-medium">Weather Impact</h4>
                    </div>
                    <p className="text-sm text-gray-400">-12% on rainy days</p>
                    <p className="text-xs text-gray-500 mt-1">Consider remote options</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Attendance Trends */}
            <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <LineChart className="w-5 h-5 text-purple-400" />
                  Attendance Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { day: 'Mon', attendance: 92, productivity: 88 },
                      { day: 'Tue', attendance: 95, productivity: 91 },
                      { day: 'Wed', attendance: 94, productivity: 93 },
                      { day: 'Thu', attendance: 96, productivity: 95 },
                      { day: 'Fri', attendance: 89, productivity: 87 },
                      { day: 'Sat', attendance: 45, productivity: 82 },
                      { day: 'Sun', attendance: 38, productivity: 79 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="day" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="attendance" 
                        stroke="#8b5cf6" 
                        fill="url(#purpleGradient)" 
                        strokeWidth={2}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="productivity" 
                        stroke="#ec4899" 
                        fill="url(#pinkGradient)" 
                        strokeWidth={2}
                      />
                      <defs>
                        <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="pinkGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#ec4899" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Department Comparison */}
            <Card className="bg-black/40 backdrop-blur-xl border-2 border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-purple-400" />
                  Department Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Pie
                        data={departmentStats}
                        dataKey="present"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#ec4899" />
                        <Cell fill="#3b82f6" />
                        <Cell fill="#10b981" />
                        <Cell fill="#f59e0b" />
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.9)', 
                          border: '1px solid #333',
                          borderRadius: '8px'
                        }}
                      />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Insights Tab */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {insights.map((insight, index) => (
              <Card key={index} className="bg-black/40 backdrop-blur-xl border-2 border-white/10 hover:border-purple-500/50 transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center",
                      insight.bgColor
                    )}>
                      <insight.icon className={cn("w-7 h-7", insight.color)} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg">{insight.title}</h3>
                      <p className="text-gray-400 mt-1">{insight.description}</p>
                      <div className="flex items-center gap-4 mt-4">
                        <Badge className={cn(
                          "text-sm",
                          insight.bgColor,
                          insight.color,
                          "border",
                          insight.color.replace('text', 'border')
                        )}>
                          {insight.change}
                        </Badge>
                        <Button variant="ghost" size="sm" className="text-purple-400 hover:text-purple-300">
                          View Details
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Mark Attendance Modal */}
      <Modal open={showMarkAttendance} onOpenChange={setShowMarkAttendance}>
        <ModalContent size="xl">
          <ModalHeader>
            <ModalTitle className="flex items-center gap-2">
              <UserCheck className="w-6 h-6 text-blue-400" />
              Mark Attendance
            </ModalTitle>
            <ModalDescription>
              Record employee check-in or check-out
            </ModalDescription>
          </ModalHeader>
          
          <ModalBody className="space-y-6">
            {/* Employee Selection */}
            <div>
              <Label className="text-white mb-2">Select Employee</Label>
              <Select value={markAttendanceData.employeeId} onValueChange={(value) => setMarkAttendanceData({...markAttendanceData, employeeId: value})}>
                <SelectTrigger className="w-full bg-white/5 border-white/10">
                  <SelectValue placeholder="Choose an employee" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((emp) => (
                    <SelectItem key={emp.id} value={emp.id.toString()}>
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs">
                            {emp.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <span>{emp.name}</span>
                        <span className="text-gray-400 text-sm">• {emp.department}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Action Type */}
            <div>
              <Label className="text-white mb-2">Action Type</Label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setMarkAttendanceData({...markAttendanceData, action: 'checkin'})}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all",
                    markAttendanceData.action === 'checkin'
                      ? "bg-green-500/20 border-green-500 text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                  )}
                >
                  <LogIn className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Check In</span>
                </button>
                
                <button
                  onClick={() => setMarkAttendanceData({...markAttendanceData, action: 'checkout'})}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all",
                    markAttendanceData.action === 'checkout'
                      ? "bg-red-500/20 border-red-500 text-white"
                      : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                  )}
                >
                  <LogOut className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">Check Out</span>
                </button>
              </div>
            </div>

            {/* Time and Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white mb-2">Time</Label>
                <Input
                  type="time"
                  value={markAttendanceData.time}
                  onChange={(e) => setMarkAttendanceData({...markAttendanceData, time: e.target.value})}
                  className="bg-white/5 border-white/10"
                />
              </div>
              
              <div>
                <Label className="text-white mb-2">Location</Label>
                <Select value={markAttendanceData.location} onValueChange={(value) => setMarkAttendanceData({...markAttendanceData, location: value})}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Main Office">Main Office</SelectItem>
                    <SelectItem value="Gaming Arena">Gaming Arena</SelectItem>
                    <SelectItem value="Content Studio">Content Studio</SelectItem>
                    <SelectItem value="Remote">Remote</SelectItem>
                    <SelectItem value="Event Venue">Event Venue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <Label className="text-white mb-2">Notes (Optional)</Label>
              <Textarea
                placeholder="Add any additional notes..."
                value={markAttendanceData.notes}
                onChange={(e) => setMarkAttendanceData({...markAttendanceData, notes: e.target.value})}
                className="bg-white/5 border-white/10 min-h-[80px]"
              />
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2">
              <Badge 
                className="cursor-pointer hover:bg-white/10"
                onClick={() => setMarkAttendanceData({...markAttendanceData, notes: 'Late due to traffic'})}
              >
                Late - Traffic
              </Badge>
              <Badge 
                className="cursor-pointer hover:bg-white/10"
                onClick={() => setMarkAttendanceData({...markAttendanceData, notes: 'Working from home today'})}
              >
                Remote Work
              </Badge>
              <Badge 
                className="cursor-pointer hover:bg-white/10"
                onClick={() => setMarkAttendanceData({...markAttendanceData, notes: 'Early departure - approved'})}
              >
                Early Leave
              </Badge>
              <Badge 
                className="cursor-pointer hover:bg-white/10"
                onClick={() => setMarkAttendanceData({...markAttendanceData, notes: 'Client meeting offsite'})}
              >
                Client Meeting
              </Badge>
            </div>
          </ModalBody>
          
          <ModalFooter>
            <Button variant="secondary" onClick={() => setShowMarkAttendance(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleMarkAttendance}
              className={cn(
                "text-white",
                markAttendanceData.action === 'checkin'
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                  : "bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
              )}
            >
              {markAttendanceData.action === 'checkin' ? <LogIn className="w-4 h-4 mr-2" /> : <LogOut className="w-4 h-4 mr-2" />}
              Confirm {markAttendanceData.action === 'checkin' ? 'Check-in' : 'Check-out'}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Employee Details Modal */}
      <Modal open={showEmployeeDetails} onOpenChange={setShowEmployeeDetails}>
        <ModalContent size="xl">
          {selectedEmployee && (
            <>
              <ModalHeader>
                <ModalTitle className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-white/10">
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                      {selectedEmployee.avatar}
                    </AvatarFallback>
                  </Avatar>
                  {selectedEmployee.name}
                </ModalTitle>
                <ModalDescription>
                  {selectedEmployee.role} • {selectedEmployee.department}
                </ModalDescription>
              </ModalHeader>
              
              <ModalBody className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <Clock className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Check-in</p>
                    <p className="text-lg font-semibold text-white">{selectedEmployee.checkIn || '--:--'}</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <Timer className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Hours</p>
                    <p className="text-lg font-semibold text-white">{selectedEmployee.hoursWorked}</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <Gauge className="w-6 h-6 text-green-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Productivity</p>
                    <p className="text-lg font-semibold text-white">{selectedEmployee.productivity}%</p>
                  </div>
                  <div className="text-center p-4 bg-white/5 rounded-xl">
                    <Flame className="w-6 h-6 text-orange-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Streak</p>
                    <p className="text-lg font-semibold text-white">{selectedEmployee.streak} days</p>
                  </div>
                </div>

                {/* Activity Timeline */}
                <div>
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    Today's Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <LogIn className="w-4 h-4 text-green-400" />
                      <span className="text-white">Checked in at {selectedEmployee.checkIn}</span>
                      <span className="text-gray-400 text-sm ml-auto">{selectedEmployee.location}</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <Coffee className="w-4 h-4 text-yellow-400" />
                      <span className="text-white">Break taken</span>
                      <span className="text-gray-400 text-sm ml-auto">10:30 AM - 10:45 AM</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <Video className="w-4 h-4 text-blue-400" />
                      <span className="text-white">Team meeting</span>
                      <span className="text-gray-400 text-sm ml-auto">2:00 PM - 3:00 PM</span>
                    </div>
                  </div>
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </AdminLayout>
  );
}