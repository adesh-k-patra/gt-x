import { useState, useEffect } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin,
  CheckCircle,
  PlayCircle,
  StopCircle,
  BarChart3,
  TrendingUp,
  Timer,
  Activity,
  Award,
  AlertTriangle,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  Zap
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis
} from "recharts";

import TimesheetPage from "./timesheet";
export default TimesheetPage;

// Original attendance component renamed
function MemberAttendanceOld() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [currentSession, setCurrentSession] = useState<string | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<any>(null);
  
  const stats = [
    {
      title: "Hours This Week",
      value: "38.5h",
      target: "40h",
      percentage: 96,
      icon: Clock,
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-400"
    },
    {
      title: "Attendance Rate",
      value: "98.2%",
      change: "+2.8%",
      trend: "up",
      icon: CheckCircle,
      bgColor: "bg-green-500/10",
      iconColor: "text-green-400"
    },
    {
      title: "Average Daily",
      value: "8.6h",
      change: "+0.4h",
      trend: "up",
      icon: BarChart3,
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-400"
    },
    {
      title: "Monthly Bonus",
      value: "$250",
      change: "Perfect attendance",
      trend: "neutral",
      icon: Award,
      bgColor: "bg-yellow-500/10",
      iconColor: "text-yellow-400"
    }
  ];

  const weeklyData = [
    { day: "Mon", hours: 8.5, target: 8 },
    { day: "Tue", hours: 9.2, target: 8 },
    { day: "Wed", hours: 7.8, target: 8 },
    { day: "Thu", hours: 8.3, target: 8 },
    { day: "Fri", hours: 8.7, target: 8 },
    { day: "Sat", hours: 6, target: 6 },
    { day: "Sun", hours: 0, target: 0 }
  ];

  const monthlyTrend = [
    { month: "Aug", percentage: 92 },
    { month: "Sep", percentage: 94 },
    { month: "Oct", percentage: 95 },
    { month: "Nov", percentage: 96 },
    { month: "Dec", percentage: 97 },
    { month: "Jan", percentage: 98 }
  ];

  const recentSessions = [
    {
      id: 1,
      date: "2025-01-27",
      checkIn: "09:15 AM",
      checkOut: "06:30 PM",
      duration: "9h 15m",
      breaks: "45m",
      productive: "8h 30m",
      status: "completed",
      location: "Main Office",
      activities: ["Training Session", "Team Meeting", "Practice Matches"]
    },
    {
      id: 2,
      date: "2025-01-26",
      checkIn: "09:00 AM",
      checkOut: "05:45 PM",
      duration: "8h 45m",
      breaks: "30m",
      productive: "8h 15m",
      status: "completed",
      location: "Remote",
      activities: ["Stream Session", "Content Creation", "Strategy Review"]
    },
    {
      id: 3,
      date: "2025-01-25",
      checkIn: "08:45 AM",
      checkOut: "05:30 PM",
      duration: "8h 45m",
      breaks: "45m",
      productive: "8h 00m",
      status: "completed",
      location: "Training Center",
      activities: ["Scrimmage", "VOD Review", "Individual Practice"]
    }
  ];

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    setCurrentSession(new Date().toISOString());
  };

  const handleCheckOut = () => {
    setIsCheckedIn(false);
    setCurrentSession(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">In Progress</Badge>;
      case 'late':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Late Entry</Badge>;
      case 'absent':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Absent</Badge>;
      default:
        return null;
    }
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Attendance</h1>
            <p className="text-white/70">Track your work hours and attendance</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass border border-white/10 hover:border-red-500/50 hover:shadow-glow">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            {!isCheckedIn ? (
              <Button className="btn-primary hover:shadow-glow" onClick={handleCheckIn}>
                <PlayCircle className="w-4 h-4 mr-2" />
                Check In
              </Button>
            ) : (
              <Button className="bg-red-500 hover:bg-red-600 text-white hover:shadow-glow" onClick={handleCheckOut}>
                <StopCircle className="w-4 h-4 mr-2" />
                Check Out
              </Button>
            )}
          </div>
        </div>

        {/* Current Session Card */}
        {isCheckedIn && (
          <div className="glass-card p-6 border border-green-500/30 bg-green-500/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-green-500/20">
                  <Timer className="w-6 h-6 text-green-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">Active Session</h3>
                  <p className="text-white/70">Started at {new Date().toLocaleTimeString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-400">2h 34m</p>
                  <p className="text-white/60 text-sm">Duration</p>
                </div>
                <Button size="sm" variant="outline" className="glass border border-white/10">
                  <Activity className="w-4 h-4 mr-2" />
                  Log Activity
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.title} className="glass-card p-6 border border-white/10 hover:border-red-500/30 transition-all duration-300 hover:shadow-glow hover:transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                {stat.percentage && (
                  <div className="relative w-16 h-16">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="80%" outerRadius="100%">
                        <PolarAngleAxis type="number" domain={[0, 100]} dataKey={'value'} angleAxisId={0} tick={false} />
                        <RadialBar 
                          dataKey="value" 
                          cornerRadius={10} 
                          fill="#DC2626" 
                          data={[{ value: stat.percentage }]} 
                        />
                      </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{stat.percentage}%</span>
                    </div>
                  </div>
                )}
              </div>
              <p className="text-white/60 text-sm font-medium mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className={`text-sm ${stat.trend === "up" ? "text-green-400" : "text-white/50"}`}>
                {stat.target ? `Target: ${stat.target}` : stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Hours Chart */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-blue-500/10">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                </div>
                Weekly Hours
              </h3>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                On Track
              </Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="hours" fill="#DC2626" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="target" fill="rgba(255,255,255,0.1)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Attendance Trend */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-purple-500/10">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
                Attendance Trend
              </h3>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-white/60 text-sm">6 month streak</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" domain={[85, 100]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="#10B981" 
                    strokeWidth={2}
                    dot={{ fill: '#10B981', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Calendar and Recent Sessions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="glass-card p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-3">
              <div className="p-2 glass-card bg-green-500/10">
                <CalendarIcon className="w-5 h-5 text-green-400" />
              </div>
              Attendance Calendar
            </h3>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border border-white/10"
            />
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-white/60 text-sm">Present (22 days)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-white/60 text-sm">Late (1 day)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-white/60 text-sm">Absent (0 days)</span>
              </div>
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="lg:col-span-2 glass-card border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-blue-500/10">
                  <Clock className="w-5 h-5 text-blue-400" />
                </div>
                Recent Sessions
              </h3>
            </div>
            <div className="divide-y divide-white/5">
              {recentSessions.map((session) => (
                <div key={session.id} className="p-6 hover:bg-white/5 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-white font-medium">
                        {new Date(session.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-white/60 text-sm">{session.checkIn} - {session.checkOut}</span>
                        <Badge variant="outline" className="bg-white/5 text-white/60 border-white/10 text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {session.location}
                        </Badge>
                      </div>
                    </div>
                    {getStatusBadge(session.status)}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-3">
                    <div>
                      <p className="text-white/60 text-sm">Total Duration</p>
                      <p className="text-white font-medium">{session.duration}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Breaks</p>
                      <p className="text-white font-medium">{session.breaks}</p>
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Productive</p>
                      <p className="text-green-400 font-medium">{session.productive}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {session.activities.map((activity, index) => (
                        <span key={index} className="text-xs px-2 py-1 glass-card border border-white/10 text-white/70">
                          {activity}
                        </span>
                      ))}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="glass border border-white/10"
                      onClick={() => {
                        setSelectedSession(session);
                        setShowDetailsModal(true);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Session Details Modal */}
        <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <DialogContent className="bg-gray-900 border border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">
                Session Details
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                {selectedSession && new Date(selectedSession.date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </DialogDescription>
            </DialogHeader>
            {selectedSession && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-4 border border-white/10">
                    <p className="text-white/60 text-sm mb-1">Check In</p>
                    <p className="text-white font-medium text-lg">{selectedSession.checkIn}</p>
                  </div>
                  <div className="glass-card p-4 border border-white/10">
                    <p className="text-white/60 text-sm mb-1">Check Out</p>
                    <p className="text-white font-medium text-lg">{selectedSession.checkOut}</p>
                  </div>
                </div>
                
                <div className="glass-card p-4 border border-white/10">
                  <h4 className="text-white font-medium mb-3">Time Breakdown</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Total Duration</span>
                      <span className="text-white font-medium">{selectedSession.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Break Time</span>
                      <span className="text-yellow-400 font-medium">-{selectedSession.breaks}</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <span className="text-white font-medium">Productive Time</span>
                      <span className="text-green-400 font-bold text-lg">{selectedSession.productive}</span>
                    </div>
                  </div>
                </div>
                
                <div className="glass-card p-4 border border-white/10">
                  <h4 className="text-white font-medium mb-3">Activities</h4>
                  <div className="space-y-2">
                    {selectedSession.activities.map((activity: string, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-2 glass-card border border-white/5">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-white/80">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MemberLayout>
  );
}