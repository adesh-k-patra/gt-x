import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  Radar,
  Treemap,
  FunnelChart,
  Funnel,
  LabelList
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Target, 
  Award,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Download,
  RefreshCw,
  Calendar,
  Clock,
  Zap,
  Globe,
  Gamepad2,
  Trophy,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Share2,
  Maximize2
} from "lucide-react";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const [activeMetric, setActiveMetric] = useState("revenue");
  
  // Key Performance Indicators
  const kpiData = [
    {
      title: "Total Revenue",
      value: "$485,320",
      change: "+32.5%",
      trend: "up",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      sparkline: [65, 72, 78, 85, 90, 95, 102, 108]
    },
    {
      title: "Active Players",
      value: "156",
      change: "+18 new",
      trend: "up",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      sparkline: [140, 142, 145, 148, 150, 152, 154, 156]
    },
    {
      title: "Goal Completion",
      value: "89.2%",
      change: "+5.8%",
      trend: "up",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      sparkline: [82, 84, 85, 86, 87, 88, 89, 89.2]
    },
    {
      title: "Tournament Wins",
      value: "42",
      change: "+12 this month",
      trend: "up",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      sparkline: [30, 32, 35, 37, 38, 40, 41, 42]
    },
    {
      title: "Avg Response Time",
      value: "1.2h",
      change: "-0.3h",
      trend: "up",
      icon: Clock,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30",
      sparkline: [1.5, 1.4, 1.3, 1.3, 1.2, 1.2, 1.2, 1.2]
    },
    {
      title: "Platform Uptime",
      value: "99.9%",
      change: "+0.1%",
      trend: "up",
      icon: Activity,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      sparkline: [99.8, 99.8, 99.9, 99.9, 99.9, 99.9, 99.9, 99.9]
    }
  ];

  // Revenue Analytics Data
  const revenueData = [
    { month: "Jan", revenue: 65000, expenses: 45000, profit: 20000, growth: 0 },
    { month: "Feb", revenue: 72000, expenses: 48000, profit: 24000, growth: 10.8 },
    { month: "Mar", revenue: 78000, expenses: 50000, profit: 28000, growth: 8.3 },
    { month: "Apr", revenue: 85000, expenses: 52000, profit: 33000, growth: 9.0 },
    { month: "May", revenue: 90000, expenses: 54000, profit: 36000, growth: 5.9 },
    { month: "Jun", revenue: 95000, expenses: 56000, profit: 39000, growth: 5.6 },
    { month: "Jul", revenue: 102000, expenses: 58000, profit: 44000, growth: 7.4 }
  ];

  // Player Performance Radar
  const performanceRadar = [
    { category: "KDA", teamA: 85, teamB: 75, average: 70 },
    { category: "Win Rate", teamA: 92, teamB: 88, average: 80 },
    { category: "Goals", teamA: 88, teamB: 82, average: 75 },
    { category: "Activity", teamA: 95, teamB: 90, average: 85 },
    { category: "Revenue", teamA: 90, teamB: 85, average: 78 },
    { category: "Growth", teamA: 87, teamB: 83, average: 72 }
  ];

  // Revenue Sources
  const revenueSources = [
    { name: "Salaries", value: 45, fill: "#10B981" },
    { name: "Tournament Prizes", value: 25, fill: "#8B5CF6" },
    { name: "Sponsorships", value: 20, fill: "#F59E0B" },
    { name: "Contracts", value: 10, fill: "#3B82F6" }
  ];

  // Player Activity Heatmap
  const activityHeatmap = [
    { day: "Mon", hour: "12am", value: 20 },
    { day: "Mon", hour: "6am", value: 45 },
    { day: "Mon", hour: "12pm", value: 80 },
    { day: "Mon", hour: "6pm", value: 95 },
    { day: "Tue", hour: "12am", value: 25 },
    { day: "Tue", hour: "6am", value: 50 },
    { day: "Tue", hour: "12pm", value: 85 },
    { day: "Tue", hour: "6pm", value: 90 },
    // Add more data...
  ];

  // Conversion Funnel
  const conversionFunnel = [
    { name: "Visitors", value: 5000, fill: "#3B82F6" },
    { name: "Sign Ups", value: 2500, fill: "#8B5CF6" },
    { name: "Active Players", value: 1500, fill: "#10B981" },
    { name: "Paid Members", value: 800, fill: "#F59E0B" },
    { name: "Premium", value: 200, fill: "#EF4444" }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Analytics Dashboard
            </h1>
            <p className="text-gray-400">
              Comprehensive insights and performance metrics
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[140px] glass">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              className="glass hover-glow"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            
            <Button
              variant="outline"
              className="glass hover-glow"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            
            <Button
              className="bg-red-500 hover:bg-red-600 text-white hover-lift"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpiData.map((kpi, index) => (
            <Card 
              key={index} 
              className={`glass-card ${kpi.borderColor} card-hover group`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 ${kpi.bgColor} rounded-lg group-hover:scale-110 transition-transform`}>
                    <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                  </div>
                  {kpi.trend === "up" ? (
                    <ArrowUpRight className="w-5 h-5 text-green-400" />
                  ) : (
                    <ArrowDownRight className="w-5 h-5 text-red-400" />
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-1">
                  {kpi.value}
                </h3>
                <p className="text-gray-400 text-sm mb-3">{kpi.title}</p>
                
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${kpi.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {kpi.change}
                  </span>
                  <div className="w-16 h-8">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={kpi.sparkline.map((v, i) => ({ value: v }))}>
                        <Line 
                          type="monotone" 
                          dataKey="value" 
                          stroke={kpi.trend === "up" ? "#10B981" : "#EF4444"}
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Trends */}
          <div className="lg:col-span-2">
            <Card className="glass-card card-hover">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-white flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                    Revenue Analytics
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="hover-scale">
                      <LineChartIcon className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="hover-scale">
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="hover-scale">
                      <Maximize2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="month" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                          border: '1px solid #333',
                          borderRadius: '0px'
                        }} 
                      />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#10B981" 
                        strokeWidth={2}
                        fill="url(#colorRevenue)"
                        name="Revenue"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="profit" 
                        stroke="#8B5CF6" 
                        strokeWidth={2}
                        fill="url(#colorProfit)"
                        name="Profit"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="growth" 
                        stroke="#F59E0B" 
                        strokeWidth={2}
                        dot={{ fill: '#F59E0B' }}
                        name="Growth %"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Sources */}
          <div>
            <Card className="glass-card card-hover">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <PieChartIcon className="w-5 h-5 mr-2 text-purple-400" />
                  Revenue Sources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={revenueSources}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {revenueSources.map((entry, index) => (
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
                  {revenueSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: source.fill }}
                        />
                        <span className="text-gray-400">{source.name}</span>
                      </div>
                      <span className="text-white font-medium">{source.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Performance Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Team Performance Radar */}
          <Card className="glass-card card-hover">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-400" />
                Team Performance Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceRadar}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="category" stroke="#666" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#666" />
                    <Radar 
                      name="Team A" 
                      dataKey="teamA" 
                      stroke="#8B5CF6" 
                      fill="#8B5CF6" 
                      fillOpacity={0.3} 
                    />
                    <Radar 
                      name="Team B" 
                      dataKey="teamB" 
                      stroke="#10B981" 
                      fill="#10B981" 
                      fillOpacity={0.3} 
                    />
                    <Radar 
                      name="Average" 
                      dataKey="average" 
                      stroke="#F59E0B" 
                      fill="#F59E0B" 
                      fillOpacity={0.1} 
                    />
                    <Legend />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid #333',
                        borderRadius: '0px'
                      }} 
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Conversion Funnel */}
          <Card className="glass-card card-hover">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Filter className="w-5 h-5 mr-2 text-yellow-400" />
                User Conversion Funnel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={conversionFunnel} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis type="number" stroke="#666" />
                    <YAxis dataKey="name" type="category" stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid #333',
                        borderRadius: '0px'
                      }} 
                    />
                    <Bar dataKey="value" fill="#8884d8">
                      {conversionFunnel.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 space-y-2">
                {conversionFunnel.map((stage, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{stage.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{stage.value.toLocaleString()}</span>
                      {index > 0 && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                          {((stage.value / conversionFunnel[index - 1].value) * 100).toFixed(0)}%
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Metrics */}
        <Card className="glass-card card-hover">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl text-white flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                Real-time Activity Monitor
              </CardTitle>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 pulse-glow">
                LIVE
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <Users className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <p className="text-2xl font-bold text-white">142</p>
                <p className="text-sm text-gray-400">Active Now</p>
              </div>
              
              <div className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <Gamepad2 className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <p className="text-2xl font-bold text-white">38</p>
                <p className="text-sm text-gray-400">In Game</p>
              </div>
              
              <div className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <Eye className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <p className="text-2xl font-bold text-white">2.4k</p>
                <p className="text-sm text-gray-400">Stream Viewers</p>
              </div>
              
              <div className="text-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                <Globe className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
                <p className="text-2xl font-bold text-white">18</p>
                <p className="text-sm text-gray-400">Countries</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}