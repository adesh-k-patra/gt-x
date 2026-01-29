import { useState, useEffect } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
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
  RadialBarChart,
  RadialBar
} from "recharts";
import { 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Target,
  Award,
  Zap,
  Activity,
  Eye,
  MessageSquare,
  Download,
  Filter,
  Crown,
  Shield,
  Gamepad2,
  Star,
  BarChart3,
  CreditCard,
  FileText,
  UserCheck,
  Send,
  Briefcase,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  ChevronRight,
  AlertCircle
} from "lucide-react";

export default function AdminDashboardNew() {
  const [timeRange, setTimeRange] = useState("7d");

  // Fetch real dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['/api/admin/dashboard', timeRange],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Use real data or default values
  const criticalMetrics = dashboardData?.criticalMetrics || {
    revenue: { value: "$0", change: "0%", trend: "up" },
    pendingPayments: { value: "$0", count: 0, urgent: 0 },
    activeContracts: { value: 0, expiringSoon: 0, totalValue: "$0" },
    teamAttendance: { value: "0%", present: 0, absent: 0 },
  };

  // Revenue & Cash Flow Data
  const revenueData = [
    { date: 'Mon', revenue: 42000, expenses: 28000, profit: 14000, payments: 8 },
    { date: 'Tue', revenue: 48000, expenses: 30000, profit: 18000, payments: 12 },
    { date: 'Wed', revenue: 45000, expenses: 29000, profit: 16000, payments: 10 },
    { date: 'Thu', revenue: 52000, expenses: 32000, profit: 20000, payments: 15 },
    { date: 'Fri', revenue: 49000, expenses: 31000, profit: 18000, payments: 11 },
    { date: 'Sat', revenue: 38000, expenses: 25000, profit: 13000, payments: 7 },
    { date: 'Sun', revenue: 35000, expenses: 23000, profit: 12000, payments: 5 },
  ];

  // Contract & Sponsorship Status
  const contractsData = [
    { type: 'Player Contracts', active: 24, pending: 5, value: 680000 },
    { type: 'Sponsorships', active: 12, pending: 3, value: 450000 },
    { type: 'Vendor Contracts', active: 8, pending: 2, value: 120000 },
  ];

  // Pending Actions
  const pendingActions = [
    { id: 1, type: 'payment', title: 'Team Alpha Salary', amount: 25000, dueIn: '2 days', priority: 'high' },
    { id: 2, type: 'contract', title: 'RedBull Sponsorship Renewal', value: 150000, status: 'negotiation', priority: 'high' },
    { id: 3, type: 'request', title: 'Equipment Purchase Request', amount: 8500, from: 'John Manager', priority: 'medium' },
    { id: 4, type: 'attendance', title: '3 Team Members Late Check-in', date: 'Today', priority: 'low' },
    { id: 5, type: 'goal', title: '5 Goals Pending Verification', count: 5, priority: 'medium' },
  ];

  // Team Performance Metrics
  const teamPerformance = [
    { team: 'Alpha', winRate: 78, earnings: 125000, goals: 92 },
    { team: 'Beta', winRate: 65, earnings: 98000, goals: 85 },
    { team: 'Gamma', winRate: 82, earnings: 145000, goals: 94 },
    { team: 'Delta', winRate: 71, earnings: 112000, goals: 88 },
  ];

  // Attendance Overview
  const attendanceData = [
    { status: 'On Time', value: 42, color: '#10b981' },
    { status: 'Late', value: 5, color: '#f59e0b' },
    { status: 'Absent', value: 3, color: '#ef4444' },
  ];

  return (
    <AdminLayout>
      <div className="p-4 md:p-6 bg-black min-h-screen">
        <div className="w-full space-y-4 md:space-y-6">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Executive Command Center</h1>
              <p className="text-sm md:text-base text-gray-400">Real-time organizational intelligence • Last updated: {new Date().toLocaleTimeString()}</p>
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
              {/* Quick Actions */}
              <div className="flex gap-3">
                <Link href="/admin/payroll-new">
                  <Button className="bg-[#1e3a5f] hover:bg-[#2d4a6f] text-white text-sm md:text-base">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Process</span> Payroll
                  </Button>
                </Link>
                <Link href="/admin/contracts/create">
                  <Button className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-700 text-sm md:text-base">
                    <FileText className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">New</span> Contract
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Critical Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Revenue Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-[#1e3a5f] transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Total Revenue</p>
                    <p className="text-3xl font-bold text-white mt-2">{criticalMetrics.revenue.value}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className={`flex items-center gap-1 ${
                        criticalMetrics.revenue.trend === 'up' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {criticalMetrics.revenue.trend === 'up' ? 
                          <ArrowUpRight className="w-4 h-4" /> : 
                          <ArrowDownRight className="w-4 h-4" />
                        }
                        <span className="text-sm font-medium">{criticalMetrics.revenue.change}</span>
                      </div>
                      <span className="text-gray-500 text-sm">vs last period</span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#1e3a5f]/20 rounded-lg">
                    <DollarSign className="w-8 h-8 text-[#60a5fa]" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pending Payments Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-red-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Pending Payments</p>
                    <p className="text-3xl font-bold text-white mt-2">{criticalMetrics.pendingPayments.value}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge className="bg-red-500/20 text-red-400 border-red-500/50">
                        {criticalMetrics.pendingPayments.urgent} Urgent
                      </Badge>
                      <span className="text-gray-500 text-sm">
                        {criticalMetrics.pendingPayments.count} total
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-red-500/20 rounded-lg">
                    <CreditCard className="w-8 h-8 text-red-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Contracts Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-[#8b5cf6]/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Active Contracts</p>
                    <p className="text-3xl font-bold text-white mt-2">{criticalMetrics.activeContracts.value}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
                        {criticalMetrics.activeContracts.expiringSoon} Expiring
                      </Badge>
                      <span className="text-gray-500 text-sm">
                        {criticalMetrics.activeContracts.totalValue}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 bg-[#8b5cf6]/20 rounded-lg">
                    <FileText className="w-8 h-8 text-[#8b5cf6]" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Team Attendance Card */}
            <Card className="bg-gray-900 border-gray-800 hover:border-green-500/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Team Attendance</p>
                    <p className="text-3xl font-bold text-white mt-2">{criticalMetrics.teamAttendance.value}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-green-400 text-sm">
                        {criticalMetrics.teamAttendance.present} present
                      </span>
                      <span className="text-red-400 text-sm">
                        {criticalMetrics.teamAttendance.absent} absent
                      </span>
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
              {/* Revenue & Cash Flow Chart */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <CardTitle className="text-lg md:text-xl font-bold text-white">Revenue & Cash Flow Analysis</CardTitle>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                    <Download className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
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
                        dataKey="revenue"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="profit"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorProfit)"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="expenses"
                        stroke="#ef4444"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Contracts & Sponsorships Overview */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Contracts & Sponsorships Pipeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contractsData.map((contract, index) => (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              contract.type === 'Player Contracts' ? 'bg-[#1e3a5f]/20' :
                              contract.type === 'Sponsorships' ? 'bg-green-500/20' :
                              'bg-gray-700'
                            }`}>
                              {contract.type === 'Player Contracts' ? 
                                <Users className="w-5 h-5 text-[#60a5fa]" /> :
                                contract.type === 'Sponsorships' ?
                                <Shield className="w-5 h-5 text-green-400" /> :
                                <Briefcase className="w-5 h-5 text-gray-400" />
                              }
                            </div>
                            <div>
                              <h4 className="text-white font-medium">{contract.type}</h4>
                              <p className="text-gray-400 text-sm">
                                Total Value: ${contract.value.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-green-400 font-medium">{contract.active} Active</p>
                              <p className="text-orange-400 text-sm">{contract.pending} Pending</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-gray-500" />
                          </div>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-[#1e3a5f] to-[#60a5fa] h-2 rounded-full"
                            style={{ width: `${(contract.active / (contract.active + contract.pending)) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Team Performance Grid */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Team Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {teamPerformance.map((team, index) => (
                      <div key={index} className="bg-gray-800/50 rounded-lg p-4 hover:bg-gray-800 transition-colors">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white font-medium">Team {team.team}</h4>
                          <Badge className={`
                            ${team.winRate >= 80 ? 'bg-green-500/20 text-green-400' :
                              team.winRate >= 70 ? 'bg-blue-500/20 text-blue-400' :
                              'bg-orange-500/20 text-orange-400'}
                          `}>
                            {team.winRate}% Win Rate
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Earnings</span>
                            <span className="text-white font-medium">${(team.earnings / 1000).toFixed(0)}k</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-400">Goal Completion</span>
                            <span className="text-white font-medium">{team.goals}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-4 md:space-y-6">
              {/* Pending Actions */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-xl font-bold text-white">Pending Actions</CardTitle>
                  <Badge className="bg-red-500/20 text-red-400">
                    {pendingActions.length} Items
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pendingActions.map((action) => (
                    <div key={action.id} className="bg-gray-800/50 rounded-lg p-3 hover:bg-gray-800 transition-colors cursor-pointer">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${
                          action.priority === 'high' ? 'bg-red-500/20' :
                          action.priority === 'medium' ? 'bg-orange-500/20' :
                          'bg-gray-700'
                        }`}>
                          {action.type === 'payment' ? <CreditCard className="w-4 h-4 text-red-400" /> :
                           action.type === 'contract' ? <FileText className="w-4 h-4 text-orange-400" /> :
                           action.type === 'request' ? <Send className="w-4 h-4 text-blue-400" /> :
                           action.type === 'attendance' ? <UserCheck className="w-4 h-4 text-yellow-400" /> :
                           <Target className="w-4 h-4 text-purple-400" />
                          }
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white text-sm font-medium">{action.title}</h4>
                          <p className="text-gray-400 text-xs mt-1">
                            {action.amount && `$${action.amount.toLocaleString()} • `}
                            {action.value && `$${action.value.toLocaleString()} • `}
                            {action.dueIn || action.date || action.status || `${action.count} items`}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-500" />
                      </div>
                    </div>
                  ))}
                  <Link href="/admin/notifications">
                    <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
                      View All Actions
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Today's Attendance */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Today's Attendance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={attendanceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {attendanceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                          labelStyle={{ color: '#f3f4f6' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2">
                    {attendanceData.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-gray-400 text-sm">{item.status}</span>
                        </div>
                        <span className="text-white font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/admin/attendance">
                    <Button className="w-full mt-4 bg-gray-800 hover:bg-gray-700 text-white border border-gray-700">
                      <UserCheck className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-white">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-[#60a5fa]" />
                      <span className="text-gray-300">New Requests</span>
                    </div>
                    <Badge className="bg-[#1e3a5f]/20 text-[#60a5fa]">12</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-yellow-400" />
                      <span className="text-gray-300">Goals Achieved</span>
                    </div>
                    <Badge className="bg-yellow-500/20 text-yellow-400">45</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">Active Payouts</span>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400">8</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-400" />
                      <span className="text-gray-300">Issues</span>
                    </div>
                    <Badge className="bg-red-500/20 text-red-400">3</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}