import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp,
  TrendingDown, 
  Download, 
  Calendar,
  DollarSign,
  Users,
  Clock,
  FileText,
  Filter,
  RefreshCw,
  PieChart,
  LineChart,
  Target,
  Trophy,
  Zap,
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("this-month");
  const [reportType, setReportType] = useState("overview");
  const { toast } = useToast();
  
  const reportTypes = [
    { id: "overview", name: "Financial Overview", icon: DollarSign, color: "text-green-400" },
    { id: "payroll", name: "Payroll Reports", icon: Users, color: "text-blue-400" },
    { id: "attendance", name: "Attendance Reports", icon: Clock, color: "text-yellow-400" },
    { id: "sponsorships", name: "Sponsorship Analytics", icon: Trophy, color: "text-purple-400" }
  ];

  const quickStats = [
    {
      title: "Total Revenue",
      value: "$156,750",
      change: "+18.2%",
      trend: "up",
      period: "This Month",
      icon: DollarSign
    },
    {
      title: "Payroll Expenses",
      value: "$42,890",
      change: "+5.1%",
      trend: "up",
      period: "This Month",
      icon: Users
    },
    {
      title: "Net Profit",
      value: "$113,860",
      change: "+25.3%",
      trend: "up",
      period: "This Month",
      icon: TrendingUp
    },
    {
      title: "Team Productivity",
      value: "94.5%",
      change: "-2.1%",
      trend: "down",
      period: "This Month",
      icon: Zap
    }
  ];

  const performanceMetrics = [
    {
      category: "Revenue Streams",
      metrics: [
        { name: "Sponsorships", value: 65000, percentage: 41, color: "bg-purple-500" },
        { name: "Tournament Winnings", value: 45000, percentage: 29, color: "bg-blue-500" },
        { name: "Content Creation", value: 35000, percentage: 22, color: "bg-green-500" },
        { name: "Merchandise", value: 11750, percentage: 8, color: "bg-yellow-500" }
      ]
    },
    {
      category: "Department Expenses",
      metrics: [
        { name: "Competitive Team", value: 22000, percentage: 51, color: "bg-red-500" },
        { name: "Content Creation", value: 12000, percentage: 28, color: "bg-orange-500" },
        { name: "Operations", value: 5890, percentage: 14, color: "bg-pink-500" },
        { name: "Marketing", value: 3000, percentage: 7, color: "bg-indigo-500" }
      ]
    }
  ];

  const topPerformers = [
    { name: "Alex Chen", role: "Pro Player", metric: "$12,500", growth: "+45%", rank: 1 },
    { name: "Sarah Kim", role: "Content Creator", metric: "$8,200", growth: "+32%", rank: 2 },
    { name: "Marcus Johnson", role: "Team Coach", metric: "$6,800", growth: "+28%", rank: 3 },
    { name: "Emma Davis", role: "Community Manager", metric: "$5,100", growth: "+15%", rank: 4 }
  ];

  const handleGenerateReport = () => {
    apiRequest("POST", "/api/admin/reports/generate", {
      period: selectedPeriod,
      reportType: "comprehensive"
    })
      .then(() => {
        toast({
          title: "Report Generated",
          description: "Your detailed report has been generated successfully.",
        });
      })
      .catch(error => {
        toast({
          title: "Generation Failed",
          description: error.message || "Failed to generate report. Please try again.",
          variant: "destructive"
        });
      });
  };

  const handleExportReport = (format: string) => {
    apiRequest("POST", "/api/admin/reports/export", {
      period: selectedPeriod,
      format: format.toLowerCase()
    })
      .then((response) => response.blob())
      .then((blob) => {
        // Create download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `report_${selectedPeriod}.${format.toLowerCase()}`;
        link.click();
        window.URL.revokeObjectURL(url);
        
        toast({
          title: "Export Successful",
          description: `Report exported as ${format.toUpperCase()} successfully.`,
        });
      })
      .catch(error => {
        toast({
          title: "Export Failed",
          description: error.message || "Failed to export report. Please try again.",
          variant: "destructive"
        });
      });
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Analytics & Reports</h1>
              <p className="text-gray-400">Comprehensive insights and performance analytics</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white rounded-none">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="this-week">This Week</SelectItem>
                  <SelectItem value="this-month">This Month</SelectItem>
                  <SelectItem value="this-quarter">This Quarter</SelectItem>
                  <SelectItem value="this-year">This Year</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none"
                onClick={() => window.location.reload()}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button 
                className="btn-primary rounded-none"
                onClick={handleGenerateReport}
              >
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>

        {/* Report Type Selector */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {reportTypes.map((type) => (
            <div
              key={type.id}
              className={`glass-card p-4 border rounded-none cursor-pointer transition-all hover:border-red-500/50 ${
                reportType === type.id ? 'border-red-500' : 'border-white/10'
              }`}
              onClick={() => setReportType(type.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 glass-card bg-white/5 rounded-none ${type.color}`}>
                    <type.icon className="w-5 h-5" />
                  </div>
                  <span className="text-white font-medium">{type.name}</span>
                </div>
                {reportType === type.id && (
                  <ChevronRight className="w-5 h-5 text-red-400" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => (
            <div key={index} className="glass-card p-6 border border-white/10 rounded-none hover:border-red-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 glass-card bg-white/5 rounded-none">
                  <stat.icon className="w-6 h-6 text-red-400" />
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{stat.period}</p>
                  <div className="flex items-center gap-1">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-400" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {performanceMetrics.map((section, idx) => (
            <div key={idx} className="glass-card p-6 border border-white/10 rounded-none">
              <h3 className="text-lg font-semibold text-white mb-6">{section.category}</h3>
              <div className="space-y-4">
                {section.metrics.map((metric, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 text-sm">{metric.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium">${metric.value.toLocaleString()}</span>
                        <Badge className="bg-white/10 text-gray-300 border-white/20 rounded-none text-xs">
                          {metric.percentage}%
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-none overflow-hidden">
                      <div 
                        className={`h-full ${metric.color} transition-all duration-500`}
                        style={{ width: `${metric.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Total</span>
                  <span className="text-white font-bold text-lg">
                    ${section.metrics.reduce((sum, m) => sum + m.value, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Placeholder */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue & Expense Trends</h3>
            <div className="flex items-center gap-3">
              <Button 
                size="sm"
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Custom Range
              </Button>
            </div>
          </div>
          <div className="h-80 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <LineChart className="w-16 h-16 mx-auto mb-4 text-gray-600" />
              <p className="text-lg">Revenue & Expense Chart</p>
              <p className="text-sm mt-2">Interactive chart visualization</p>
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Top Performers</h3>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">
              This Month
            </Badge>
          </div>
          <div className="space-y-4">
            {topPerformers.map((performer) => (
              <div 
                key={performer.rank}
                className="flex items-center justify-between p-4 glass-card bg-white/5 rounded-none hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 glass-card rounded-none flex items-center justify-center font-bold text-white ${
                    performer.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                    performer.rank === 2 ? 'bg-gray-400/20 text-gray-300' :
                    performer.rank === 3 ? 'bg-orange-600/20 text-orange-400' :
                    'bg-white/10'
                  }`}>
                    #{performer.rank}
                  </div>
                  <div>
                    <p className="font-medium text-white">{performer.name}</p>
                    <p className="text-sm text-gray-400">{performer.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">{performer.metric}</p>
                  <div className="flex items-center gap-1 justify-end">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-sm text-green-400">{performer.growth}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="glass-card p-6 border border-white/10 rounded-none">
          <h3 className="text-lg font-semibold text-white mb-4">Export Options</h3>
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none"
              onClick={() => handleExportReport('pdf')}
            >
              <FileText className="w-4 h-4 mr-2" />
              Export as PDF
            </Button>
            <Button 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none"
              onClick={() => handleExportReport('excel')}
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Export as Excel
            </Button>
            <Button 
              variant="outline" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none"
              onClick={() => handleExportReport('csv')}
            >
              <Download className="w-4 h-4 mr-2" />
              Export as CSV
            </Button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}