import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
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
  Radar
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  Clock,
  Award,
  Activity,
  Calendar,
  Trophy,
  Star,
  Zap,
  Eye,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Download,
  RefreshCw,
  Gamepad2,
  Users,
  Timer,
  CheckCircle,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Medal,
  Crown,
  Hash
} from "lucide-react";

export default function MemberAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const [selectedMetric, setSelectedMetric] = useState("earnings");
  
  // Personal Performance KPIs
  const personalKPIs = [
    {
      title: "Total Earnings",
      value: "$18,450",
      change: "+$2,340",
      trend: "up",
      percentChange: "+14.5%",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30"
    },
    {
      title: "Goals Completed",
      value: "42",
      change: "+8 this month",
      trend: "up",
      percentChange: "+23.5%",
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Win Rate",
      value: "73.2%",
      change: "+5.8%",
      trend: "up",
      percentChange: "+8.6%",
      icon: Trophy,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30"
    },
    {
      title: "Avg K/D Ratio",
      value: "2.4",
      change: "+0.3",
      trend: "up",
      percentChange: "+14.3%",
      icon: Gamepad2,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Stream Hours",
      value: "186",
      change: "+24 hrs",
      trend: "up",
      percentChange: "+14.8%",
      icon: Timer,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30"
    },
    {
      title: "Team Rank",
      value: "#3",
      change: "↑2 positions",
      trend: "up",
      icon: Medal,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/30"
    }
  ];

  // Earnings Over Time
  const earningsData = [
    { month: "Jan", earnings: 2400, goals: 5, bonus: 400 },
    { month: "Feb", earnings: 2800, goals: 7, bonus: 600 },
    { month: "Mar", earnings: 3200, goals: 8, bonus: 800 },
    { month: "Apr", earnings: 2900, goals: 6, bonus: 500 },
    { month: "May", earnings: 3500, goals: 9, bonus: 900 },
    { month: "Jun", earnings: 3650, goals: 10, bonus: 1000 }
  ];

  // Performance Metrics
  const performanceMetrics = [
    { metric: "KDA", current: 85, average: 75, top10: 90 },
    { metric: "Win Rate", current: 73, average: 65, top10: 85 },
    { metric: "Goals", current: 92, average: 80, top10: 95 },
    { metric: "Accuracy", current: 78, average: 70, top10: 88 },
    { metric: "Team Play", current: 88, average: 75, top10: 92 },
    { metric: "Consistency", current: 82, average: 72, top10: 90 }
  ];

  // Income Sources
  const incomeSources = [
    { source: "Base Salary", amount: 12000, percentage: 65, fill: "#10B981" },
    { source: "Performance Bonus", amount: 3500, percentage: 19, fill: "#8B5CF6" },
    { source: "Tournament Prizes", amount: 2000, percentage: 11, fill: "#F59E0B" },
    { source: "Stream Revenue", amount: 950, percentage: 5, fill: "#3B82F6" }
  ];

  // Game Performance
  const gamePerformance = [
    { game: "Valorant", winRate: 78, kda: 2.8, hours: 82 },
    { game: "CS2", winRate: 72, kda: 2.4, hours: 64 },
    { game: "Rocket League", winRate: 85, kda: 3.2, hours: 48 },
    { game: "Overwatch 2", winRate: 69, kda: 2.1, hours: 36 }
  ];

  // Goal Completion Timeline
  const goalTimeline = [
    { week: "W1", completed: 3, target: 3, onTime: 100 },
    { week: "W2", completed: 4, target: 5, onTime: 80 },
    { week: "W3", completed: 5, target: 5, onTime: 100 },
    { week: "W4", completed: 3, target: 4, onTime: 75 },
    { week: "W5", completed: 6, target: 6, onTime: 100 },
    { week: "W6", completed: 5, target: 5, onTime: 100 }
  ];

  // Activity Heatmap (Hours played by day/time)
  const activityHeatmap = [
    { day: "Mon", morning: 2, afternoon: 3, evening: 4, night: 2 },
    { day: "Tue", morning: 1, afternoon: 4, evening: 5, night: 3 },
    { day: "Wed", morning: 2, afternoon: 3, evening: 4, night: 2 },
    { day: "Thu", morning: 1, afternoon: 3, evening: 5, night: 3 },
    { day: "Fri", morning: 2, afternoon: 4, evening: 6, night: 4 },
    { day: "Sat", morning: 3, afternoon: 5, evening: 6, night: 3 },
    { day: "Sun", morning: 3, afternoon: 4, evening: 5, night: 2 }
  ];

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Personal Analytics
            </h1>
            <p className="text-gray-400">
              Track your performance, earnings, and growth metrics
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
          {personalKPIs.map((kpi, index) => (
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
                <p className="text-gray-400 text-sm mb-2">{kpi.title}</p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className={kpi.trend === "up" ? "text-green-400" : "text-red-400"}>
                    {kpi.change}
                  </span>
                  <span className="text-gray-500">
                    {kpi.percentChange}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Earnings Analysis */}
          <div className="lg:col-span-2">
            <Card className="glass-card card-hover">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-white flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                    Earnings & Performance
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="hover-scale">
                      <LineChartIcon className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="hover-scale">
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={earningsData}>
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
                      <Line 
                        type="monotone" 
                        dataKey="earnings" 
                        stroke="#10B981" 
                        strokeWidth={2}
                        dot={{ fill: '#10B981' }}
                        name="Total Earnings"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="bonus" 
                        stroke="#8B5CF6" 
                        strokeWidth={2}
                        dot={{ fill: '#8B5CF6' }}
                        name="Bonus"
                      />
                      <Bar dataKey="goals" fill="#F59E0B" name="Goals Completed" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">$3,650</p>
                    <p className="text-sm text-gray-400">This Month</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">+14.5%</p>
                    <p className="text-sm text-gray-400">Growth Rate</p>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-2xl font-bold text-white">$22,100</p>
                    <p className="text-sm text-gray-400">YTD Earnings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Income Sources */}
          <div>
            <Card className="glass-card card-hover">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <PieChartIcon className="w-5 h-5 mr-2 text-blue-400" />
                  Income Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={incomeSources}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="amount"
                      >
                        {incomeSources.map((entry, index) => (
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
                  {incomeSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-white/5 rounded transition-colors">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: source.fill }}
                        />
                        <span className="text-gray-400">{source.source}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-white font-medium">
                          ${source.amount.toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-sm ml-2">
                          ({source.percentage}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Performance Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Performance Radar */}
          <Card className="glass-card card-hover">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-400" />
                Performance Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceMetrics}>
                    <PolarGrid stroke="#333" />
                    <PolarAngleAxis dataKey="metric" stroke="#666" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#666" />
                    <Radar 
                      name="Your Performance" 
                      dataKey="current" 
                      stroke="#8B5CF6" 
                      fill="#8B5CF6" 
                      fillOpacity={0.3} 
                    />
                    <Radar 
                      name="Team Average" 
                      dataKey="average" 
                      stroke="#10B981" 
                      fill="#10B981" 
                      fillOpacity={0.1} 
                    />
                    <Radar 
                      name="Top 10%" 
                      dataKey="top10" 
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

          {/* Goal Completion */}
          <Card className="glass-card card-hover">
            <CardHeader>
              <CardTitle className="text-xl text-white flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-400" />
                Goal Achievement Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={goalTimeline}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="week" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                        border: '1px solid #333',
                        borderRadius: '0px'
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="completed" fill="#10B981" name="Completed" />
                    <Bar dataKey="target" fill="#3B82F6" name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="flex items-center justify-between mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <div>
                  <p className="text-white font-medium">Overall Completion Rate</p>
                  <p className="text-gray-400 text-sm">Last 6 weeks</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-400">92%</p>
                  <p className="text-green-400 text-sm">+8% vs avg</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Performance */}
        <Card className="glass-card card-hover">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <Gamepad2 className="w-5 h-5 mr-2 text-yellow-400" />
              Game-by-Game Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gamePerformance.map((game, index) => (
                <div key={index} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-white font-medium text-lg">{game.game}</h4>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      {game.hours} hours
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Win Rate</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${game.winRate}%` }}
                          />
                        </div>
                        <span className="text-white font-medium">{game.winRate}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-gray-400 text-sm mb-1">K/D/A Ratio</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(game.kda / 4) * 100}%` }}
                          />
                        </div>
                        <span className="text-white font-medium">{game.kda}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Activity Patterns */}
        <Card className="glass-card card-hover">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <Clock className="w-5 h-5 mr-2 text-orange-400" />
              Activity Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="text-gray-400 text-sm">Hours played by day and time</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left text-gray-400 text-sm p-2">Day</th>
                    <th className="text-center text-gray-400 text-sm p-2">Morning</th>
                    <th className="text-center text-gray-400 text-sm p-2">Afternoon</th>
                    <th className="text-center text-gray-400 text-sm p-2">Evening</th>
                    <th className="text-center text-gray-400 text-sm p-2">Night</th>
                  </tr>
                </thead>
                <tbody>
                  {activityHeatmap.map((day, index) => (
                    <tr key={index} className="hover:bg-white/5">
                      <td className="text-white p-2">{day.day}</td>
                      <td className="text-center p-2">
                        <div 
                          className="w-12 h-12 mx-auto rounded flex items-center justify-center text-white font-medium transition-all hover:scale-110"
                          style={{ 
                            backgroundColor: `rgba(239, 68, 68, ${day.morning / 6})`,
                            boxShadow: day.morning > 3 ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none'
                          }}
                        >
                          {day.morning}
                        </div>
                      </td>
                      <td className="text-center p-2">
                        <div 
                          className="w-12 h-12 mx-auto rounded flex items-center justify-center text-white font-medium transition-all hover:scale-110"
                          style={{ 
                            backgroundColor: `rgba(239, 68, 68, ${day.afternoon / 6})`,
                            boxShadow: day.afternoon > 3 ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none'
                          }}
                        >
                          {day.afternoon}
                        </div>
                      </td>
                      <td className="text-center p-2">
                        <div 
                          className="w-12 h-12 mx-auto rounded flex items-center justify-center text-white font-medium transition-all hover:scale-110"
                          style={{ 
                            backgroundColor: `rgba(239, 68, 68, ${day.evening / 6})`,
                            boxShadow: day.evening > 3 ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none'
                          }}
                        >
                          {day.evening}
                        </div>
                      </td>
                      <td className="text-center p-2">
                        <div 
                          className="w-12 h-12 mx-auto rounded flex items-center justify-center text-white font-medium transition-all hover:scale-110"
                          style={{ 
                            backgroundColor: `rgba(239, 68, 68, ${day.night / 6})`,
                            boxShadow: day.night > 3 ? '0 0 20px rgba(239, 68, 68, 0.5)' : 'none'
                          }}
                        >
                          {day.night}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Peak Performance Time</p>
                  <p className="text-gray-400 text-sm">Based on win rate analysis</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-400">6-9 PM</p>
                  <p className="text-green-400 text-sm">82% win rate</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </MemberLayout>
  );
}