import { useState, useEffect } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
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
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Clock,
  Target,
  Award,
  Zap,
  Activity,
  CreditCard,
  FileText,
  UserCheck,
  Trophy,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Timer,
  Gamepad2,
  Shield,
  Download
} from "lucide-react";

export default function MemberDashboardNew() {
  const [timeRange, setTimeRange] = useState("7d");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Personal Metrics
  const personalMetrics = {
    earnings: { value: "$12,450", change: "+8.5%", trend: "up", pending: "$2,800" },
    performance: { score: 87, rank: "#3", improvement: "+5" },
    goalsCompleted: { value: 23, total: 28, percentage: 82 },
    attendance: { value: "98%", streak: 15, status: "checked-in" },
  };

  // Earnings Timeline
  const earningsData = [
    { date: 'Mon', earnings: 1850, bonus: 200, goals: 3 },
    { date: 'Tue', earnings: 2100, bonus: 300, goals: 4 },
    { date: 'Wed', earnings: 1950, bonus: 150, goals: 3 },
    { date: 'Thu', earnings: 2300, bonus: 400, goals: 5 },
    { date: 'Fri', earnings: 2200, bonus: 350, goals: 4 },
    { date: 'Sat', earnings: 1600, bonus: 100, goals: 2 },
    { date: 'Sun', earnings: 1450, bonus: 50, goals: 2 },
  ];

  // Upcoming Payments
  const upcomingPayments = [
    { id: 1, type: 'salary', description: 'Monthly Base Salary', amount: 5000, date: '2024-01-31', status: 'scheduled' },
    { id: 2, type: 'bonus', description: 'Performance Bonus - January', amount: 1200, date: '2024-02-05', status: 'pending' },
    { id: 3, type: 'goal', description: 'Tournament Win Bonus', amount: 800, date: '2024-02-10', status: 'processing' },
    { id: 4, type: 'sponsorship', description: 'RedBull Sponsorship', amount: 500, date: '2024-02-15', status: 'scheduled' },
  ];

  // Active Contracts & Goals
  const activeEngagements = [
    { id: 1, type: 'contract', title: 'Team Alpha Player Contract', value: 60000, progress: 75, dueDate: '2024-06-30' },
    { id: 2, type: 'goal', title: 'Win 10 Ranked Matches', reward: 500, progress: 70, current: 7, target: 10 },
    { id: 3, type: 'sponsorship', title: 'Gaming Gear Sponsorship', value: 12000, progress: 45, dueDate: '2024-12-31' },
    { id: 4, type: 'goal', title: 'Stream 100 Hours', reward: 800, progress: 82, current: 82, target: 100 },
  ];

  // Performance Comparison
  const performanceData = [
    { metric: 'Win Rate', value: 78, teamAvg: 72, topPerformer: 85 },
    { metric: 'K/D Ratio', value: 2.3, teamAvg: 2.1, topPerformer: 2.8 },
    { metric: 'Goals', value: 82, teamAvg: 75, topPerformer: 92 },
    { metric: 'Attendance', value: 98, teamAvg: 94, topPerformer: 100 },
    { metric: 'Earnings', value: 85, teamAvg: 78, topPerformer: 95 },
  ];

  // Recent Activities
  const recentActivities = [
    { id: 1, type: 'payment', title: 'Weekly Salary Received', amount: 1250, time: '2 hours ago', icon: CreditCard },
    { id: 2, type: 'goal', title: 'Goal Completed: Win Streak', reward: 200, time: '5 hours ago', icon: Trophy },
    { id: 3, type: 'attendance', title: 'Checked In - On Time', time: '8:00 AM', icon: UserCheck },
    { id: 4, type: 'contract', title: 'Contract Offer Received', from: 'Team Beta', time: 'Yesterday', icon: FileText },
  ];

  // Quick Actions
  const quickActions = [
    { label: 'Submit Goal Proof', icon: Target, link: '/member/my-goals', count: 3 },
    { label: 'View Payouts', icon: CreditCard, link: '/member/payouts', count: 2 },
    { label: 'Check Messages', icon: Bell, link: '/member/notifications', count: 5 },
    { label: 'Update Profile', icon: UserCheck, link: '/member/profile', count: 0 },
  ];

  return (
    <MemberLayout>
      <div className="p-4 md:p-6 bg-black min-h-screen">
        <div className="w-full space-y-4 md:space-y-6">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 md:mb-8 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Personal Dashboard</h1>
              <p className="text-sm md:text-base text-gray-400">Welcome back! Here's your performance overview • {currentTime.toLocaleTimeString()}</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Time Range Selector */}
              <div className="flex bg-gray-900 border border-gray-800 rounded-lg p-0.5 overflow-x-auto">
                {['24h', '7d', '30d', '90d'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 text-xs md:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                      timeRange === range
                        ? 'bg-[#1e3a5f] text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
              {/* Quick Check-in */}
              {personalMetrics.attendance.status === 'checked-in' ? (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-medium">Checked In</span>
                </div>
              ) : (
                <Button className="bg-green-500 hover:bg-green-600 text-white">
                  <UserCheck className="w-4 h-4 mr-2" />
                  Check In
                </Button>
              )}
            </div>
          </div>

          {/* Personal Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Earnings Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-[#1e3a5f] transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Total Earnings</p>
                    <p className="text-3xl font-bold text-white mt-2">{personalMetrics.earnings.value}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`flex items-center gap-1 ${
                        personalMetrics.earnings.trend === 'up' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {personalMetrics.earnings.trend === 'up' ? 
                          <ArrowUpRight className="w-4 h-4" /> : 
                          <ArrowDownRight className="w-4 h-4" />
                        }
                        <span className="text-sm font-medium">{personalMetrics.earnings.change}</span>
                      </div>
                      <Badge className="bg-orange-500/20 text-orange-400 text-xs">
                        {personalMetrics.earnings.pending} pending
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <DollarSign className="w-8 h-8 text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Score Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-[#8b5cf6]/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Performance Score</p>
                    <p className="text-3xl font-bold text-white mt-2">{personalMetrics.performance.score}%</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6]">
                        Rank {personalMetrics.performance.rank}
                      </Badge>
                      <span className="text-green-400 text-sm">
                        +{personalMetrics.performance.improvement} pts
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#8b5cf6]/20 rounded-lg">
                    <Trophy className="w-8 h-8 text-[#8b5cf6]" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Goals Progress Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-orange-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Goals Progress</p>
                    <p className="text-3xl font-bold text-white mt-2">{personalMetrics.goalsCompleted.percentage}%</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-gray-400 text-sm">
                        {personalMetrics.goalsCompleted.value}/{personalMetrics.goalsCompleted.total} completed
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full"
                        style={{ width: `${personalMetrics.goalsCompleted.percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="p-3 bg-orange-500/20 rounded-lg">
                    <Target className="w-8 h-8 text-orange-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Attendance Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Attendance Rate</p>
                    <p className="text-3xl font-bold text-white mt-2">{personalMetrics.attendance.value}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-green-500/20 text-green-400">
                        {personalMetrics.attendance.streak} day streak
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <UserCheck className="w-8 h-8 text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            {/* Left Column - 2/3 width */}
            <div className="xl:col-span-2 space-y-4 md:space-y-6">
              {/* Earnings & Performance Chart */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl font-bold text-white">Earnings & Activity Trend</CardTitle>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                    <Download className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={earningsData}>
                      <defs>
                        <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorBonus" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                        labelStyle={{ color: '#f3f4f6' }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="earnings"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorEarnings)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="bonus"
                        stroke="#f59e0b"
                        fillOpacity={1}
                        fill="url(#colorBonus)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="goals"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        dot={{ fill: '#8b5cf6', r: 4 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Active Engagements */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Active Contracts & Goals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activeEngagements.map((engagement) => (
                      <div key={engagement.id} className="bg-gray-800/50 rounded-lg p-4 hover:bg-gray-800 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              engagement.type === 'contract' ? 'bg-[#1e3a5f]/20' :
                              engagement.type === 'goal' ? 'bg-orange-500/20' :
                              'bg-green-500/20'
                            }`}>
                              {engagement.type === 'contract' ? 
                                <FileText className="w-5 h-5 text-[#60a5fa]" /> :
                                engagement.type === 'goal' ?
                                <Target className="w-5 h-5 text-orange-400" /> :
                                <Shield className="w-5 h-5 text-green-400" />
                              }
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium">{engagement.title}</h4>
                              <div className="flex items-center gap-4 mt-1">
                                <span className="text-gray-400 text-sm">
                                  {engagement.value ? `$${engagement.value.toLocaleString()}` : `$${engagement.reward} reward`}
                                </span>
                                {engagement.dueDate && (
                                  <span className="text-gray-500 text-sm">Due: {engagement.dueDate}</span>
                                )}
                                {engagement.current !== undefined && (
                                  <span className="text-gray-500 text-sm">
                                    {engagement.current}/{engagement.target} completed
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-white">{engagement.progress}%</p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              engagement.type === 'contract' ? 'bg-gradient-to-r from-[#1e3a5f] to-[#60a5fa]' :
                              engagement.type === 'goal' ? 'bg-gradient-to-r from-orange-500 to-orange-400' :
                              'bg-gradient-to-r from-green-500 to-green-400'
                            }`}
                            style={{ width: `${engagement.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link href="/member/my-goals">
                    <Button className="w-full mt-4 bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
                      View All Goals & Contracts
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Performance Comparison */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Performance Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={performanceData}>
                      <PolarGrid stroke="#374151" />
                      <PolarAngleAxis dataKey="metric" stroke="#9ca3af" />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#9ca3af" />
                      <Radar
                        name="You"
                        dataKey="value"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                      <Radar
                        name="Team Average"
                        dataKey="teamAvg"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                      <Radar
                        name="Top Performer"
                        dataKey="topPerformer"
                        stroke="#f59e0b"
                        fill="#f59e0b"
                        fillOpacity={0.1}
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                      <Legend />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                        labelStyle={{ color: '#f3f4f6' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-6">
              {/* Upcoming Payments */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl font-bold text-white">Upcoming Payments</CardTitle>
                  <Badge className="bg-green-500/20 text-green-400">
                    {upcomingPayments.length} Payments
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingPayments.map((payment) => (
                    <div key={payment.id} className="bg-gray-800/50 rounded-lg p-3 hover:bg-gray-800 transition-colors cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          payment.type === 'salary' ? 'bg-green-500/20' :
                          payment.type === 'bonus' ? 'bg-[#60a5fa]/20' :
                          payment.type === 'goal' ? 'bg-orange-500/20' :
                          'bg-purple-500/20'
                        }`}>
                          <CreditCard className={`w-4 h-4 ${
                            payment.type === 'salary' ? 'text-green-400' :
                            payment.type === 'bonus' ? 'text-[#60a5fa]' :
                            payment.type === 'goal' ? 'text-orange-400' :
                            'text-purple-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white text-sm font-medium">{payment.description}</h4>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-gray-400 text-xs">{payment.date}</span>
                            <Badge className={`text-xs ${
                              payment.status === 'scheduled' ? 'bg-gray-700 text-gray-300' :
                              payment.status === 'pending' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-blue-500/20 text-blue-400'
                            }`}>
                              {payment.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-bold">${payment.amount.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link href="/member/payouts">
                    <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
                      View All Payments
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {quickActions.map((action, index) => (
                      <Link key={index} href={action.link}>
                        <div className="bg-gray-800/50 rounded-lg p-4 hover:bg-gray-800 transition-colors cursor-pointer relative">
                          <action.icon className="w-6 h-6 text-[#60a5fa] mb-2" />
                          <p className="text-gray-300 text-sm">{action.label}</p>
                          {action.count > 0 && (
                            <Badge className="absolute top-2 right-2 bg-red-500/20 text-red-400 text-xs">
                              {action.count}
                            </Badge>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Recent Activities</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'payment' ? 'bg-green-500/20' :
                        activity.type === 'goal' ? 'bg-orange-500/20' :
                        activity.type === 'attendance' ? 'bg-blue-500/20' :
                        'bg-purple-500/20'
                      }`}>
                        <activity.icon className={`w-4 h-4 ${
                          activity.type === 'payment' ? 'text-green-400' :
                          activity.type === 'goal' ? 'text-orange-400' :
                          activity.type === 'attendance' ? 'text-blue-400' :
                          'text-purple-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white text-sm font-medium">{activity.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          {activity.amount && (
                            <span className="text-green-400 text-xs font-medium">
                              +${activity.amount}
                            </span>
                          )}
                          {activity.reward && (
                            <span className="text-orange-400 text-xs font-medium">
                              +${activity.reward}
                            </span>
                          )}
                          {activity.from && (
                            <span className="text-gray-400 text-xs">
                              from {activity.from}
                            </span>
                          )}
                          <span className="text-gray-500 text-xs">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link href="/member/activity">
                    <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 text-sm">
                      View All Activities
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}