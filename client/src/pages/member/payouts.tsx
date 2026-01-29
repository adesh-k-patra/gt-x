import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  DollarSign, 
  Calendar, 
  TrendingUp,
  Download,
  Filter,
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  CreditCard,
  FileText,
  ArrowUp,
  ArrowDown,
  Receipt,
  ChevronRight,
  Info,
  Wallet,
  PiggyBank,
  Eye,
  MoreVertical
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

export default function MemberPayouts() {
  const [filterPeriod, setFilterPeriod] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPayout, setSelectedPayout] = useState<any>(null);
  
  const stats = [
    {
      title: "Total Earnings",
      value: "$42,850.00",
      change: "+18.2%",
      trend: "up",
      icon: Wallet,
      bgColor: "bg-green-500/10",
      iconColor: "text-green-400"
    },
    {
      title: "This Month",
      value: "$3,280.00",
      change: "+5.1%",
      trend: "up",
      icon: Calendar,
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-400"
    },
    {
      title: "Average Monthly",
      value: "$3,572.50",
      change: "+12.3%",
      trend: "up",
      icon: TrendingUp,
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-400"
    },
    {
      title: "Next Payout",
      value: "$3,500.00",
      change: "Feb 15, 2025",
      trend: "neutral",
      icon: Clock,
      bgColor: "bg-yellow-500/10",
      iconColor: "text-yellow-400"
    }
  ];

  const earningsData = [
    { month: "Aug", amount: 2850, bonus: 350 },
    { month: "Sep", amount: 3100, bonus: 450 },
    { month: "Oct", amount: 2950, bonus: 200 },
    { month: "Nov", amount: 3275, bonus: 525 },
    { month: "Dec", amount: 3875, bonus: 750 },
    { month: "Jan", amount: 3280, bonus: 480 }
  ];

  const payoutBreakdown = [
    { category: "Base Salary", amount: 2500, percentage: 76 },
    { category: "Performance Bonus", amount: 480, percentage: 15 },
    { category: "Tournament Winnings", amount: 200, percentage: 6 },
    { category: "Stream Revenue", amount: 100, percentage: 3 }
  ];

  const payouts = [
    {
      id: "PAY-001",
      period: "January 2025",
      baseSalary: 2500.00,
      bonuses: 780.00,
      deductions: 50.00,
      netAmount: 3230.00,
      status: "paid",
      paidDate: "2025-01-15",
      paymentMethod: "Bank Transfer",
      breakdown: [
        { type: "Base Salary", amount: 2500 },
        { type: "Performance Bonus", amount: 480 },
        { type: "Tournament Win", amount: 200 },
        { type: "Stream Revenue", amount: 100 },
        { type: "Tax Deduction", amount: -50 }
      ]
    },
    {
      id: "PAY-002",
      period: "December 2024",
      baseSalary: 2500.00,
      bonuses: 1375.00,
      deductions: 75.00,
      netAmount: 3800.00,
      status: "paid",
      paidDate: "2024-12-15",
      paymentMethod: "Bank Transfer",
      breakdown: [
        { type: "Base Salary", amount: 2500 },
        { type: "Performance Bonus", amount: 750 },
        { type: "Year-End Bonus", amount: 500 },
        { type: "Stream Revenue", amount: 125 },
        { type: "Tax Deduction", amount: -75 }
      ]
    },
    {
      id: "PAY-003",
      period: "February 2025",
      baseSalary: 2500.00,
      bonuses: 1000.00,
      deductions: 0.00,
      netAmount: 3500.00,
      status: "pending",
      paidDate: null,
      paymentMethod: "Bank Transfer",
      breakdown: [
        { type: "Base Salary", amount: 2500 },
        { type: "Performance Bonus", amount: 500 },
        { type: "Goal Completion", amount: 500 }
      ]
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Pending</Badge>;
      case 'processing':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Processing</Badge>;
      case 'failed':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Failed</Badge>;
      default:
        return null;
    }
  };

  return (
    <MemberLayout>
      <div className="space-y-4 md:space-y-8 p-4 md:p-0">
        {/* Header with Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">My Payouts</h1>
            <p className="text-sm md:text-base text-white/70">Track your earnings and payment history</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass border border-white/10 hover:border-red-500/50 hover:shadow-glow">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="btn-primary hover:shadow-glow">
              <FileText className="w-4 h-4 mr-2" />
              View Pay Stubs
            </Button>
          </div>
        </div>

        {/* Stats Cards - World-Class Design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.title} className="glass-card p-6 border border-white/10 hover:border-red-500/30 transition-all duration-300 hover:shadow-glow hover:transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                {stat.trend === "up" && <ArrowUp className="w-4 h-4 text-green-400" />}
                {stat.trend === "down" && <ArrowDown className="w-4 h-4 text-red-400" />}
              </div>
              <p className="text-white/60 text-sm font-medium mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className={`text-sm ${stat.trend === "up" ? "text-green-400" : stat.trend === "down" ? "text-red-400" : "text-white/50"}`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Earnings Trend Chart */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-purple-500/10">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                </div>
                Earnings Trend
              </h3>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                +12.3% growth
              </Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData}>
                  <defs>
                    <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#DC2626" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorBonus" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(17, 24, 39, 0.9)', 
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stackId="1"
                    stroke="#DC2626" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorEarnings)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="bonus" 
                    stackId="1"
                    stroke="#10B981" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorBonus)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payout Breakdown */}
          <div className="glass-card p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white flex items-center gap-3">
                <div className="p-2 glass-card bg-blue-500/10">
                  <PiggyBank className="w-5 h-5 text-blue-400" />
                </div>
                Current Month Breakdown
              </h3>
            </div>
            <div className="space-y-4">
              {payoutBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80 text-sm">{item.category}</span>
                    <span className="text-white font-medium">${item.amount}</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card p-6 border border-white/10">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              <Input
                placeholder="Search payouts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-glass pl-10"
              />
            </div>
            <div className="flex items-center gap-3">
              <select
                value={filterPeriod}
                onChange={(e) => setFilterPeriod(e.target.value)}
                className="input-glass px-4"
              >
                <option value="all">All Time</option>
                <option value="this-year">This Year</option>
                <option value="last-6-months">Last 6 Months</option>
                <option value="last-3-months">Last 3 Months</option>
              </select>
              <Button variant="outline" className="glass border border-white/10">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Payouts Table */}
        <div className="glass-card border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-4 text-white/60 font-medium">Period</th>
                  <th className="text-left p-4 text-white/60 font-medium">Base Salary</th>
                  <th className="text-left p-4 text-white/60 font-medium">Bonuses</th>
                  <th className="text-left p-4 text-white/60 font-medium">Deductions</th>
                  <th className="text-left p-4 text-white/60 font-medium">Net Amount</th>
                  <th className="text-left p-4 text-white/60 font-medium">Status</th>
                  <th className="text-left p-4 text-white/60 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((payout) => (
                  <tr key={payout.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div>
                        <p className="text-white font-medium">{payout.period}</p>
                        <p className="text-white/50 text-sm">{payout.id}</p>
                      </div>
                    </td>
                    <td className="p-4 text-white">${payout.baseSalary.toFixed(2)}</td>
                    <td className="p-4 text-green-400">+${payout.bonuses.toFixed(2)}</td>
                    <td className="p-4 text-red-400">
                      {payout.deductions > 0 ? `-$${payout.deductions.toFixed(2)}` : "-"}
                    </td>
                    <td className="p-4">
                      <p className="text-white font-bold">${payout.netAmount.toFixed(2)}</p>
                    </td>
                    <td className="p-4">{getStatusBadge(payout.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="glass border border-white/10 hover:border-red-500/50"
                          onClick={() => setSelectedPayout(payout)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="glass border border-white/10"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payout Details Modal - Dark Theme */}
        <Dialog open={!!selectedPayout} onOpenChange={() => setSelectedPayout(null)}>
          <DialogContent className="bg-gray-900 border border-gray-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-white">
                Payout Details - {selectedPayout?.period}
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Transaction ID: {selectedPayout?.id}
              </DialogDescription>
            </DialogHeader>
            {selectedPayout && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800 p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Payment Method</p>
                    <p className="text-white font-medium text-lg">{selectedPayout.paymentMethod}</p>
                  </div>
                  <div className="bg-gray-800 p-4 border border-gray-700">
                    <p className="text-gray-400 text-sm mb-1">Payment Date</p>
                    <p className="text-white font-medium text-lg">
                      {selectedPayout.paidDate || "Pending"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-white font-semibold text-lg">Breakdown</h4>
                  {selectedPayout.breakdown?.map((item: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 hover:bg-gray-750 transition-colors">
                      <span className="text-gray-300">{item.type}</span>
                      <span className={`font-semibold text-lg ${item.amount < 0 ? "text-red-400" : "text-green-400"}`}>
                        {item.amount < 0 ? "-" : "+"}${Math.abs(item.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between p-4 bg-gray-800 border-2 border-[#1e3a5f] mt-4">
                    <span className="text-white font-semibold text-lg">Net Amount</span>
                    <span className="text-white font-bold text-2xl">
                      ${selectedPayout.netAmount.toFixed(2)}
                    </span>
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