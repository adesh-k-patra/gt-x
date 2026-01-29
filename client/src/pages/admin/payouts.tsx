import React, { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  ModalDivider
} from "@/components/ui/modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { 
  DollarSign, 
  Users, 
  Clock, 
  TrendingUp,
  Send,
  Calendar,
  Filter,
  Search,
  Download,
  Upload,
  CheckCircle,
  AlertCircle,
  XCircle,
  MoreVertical,
  CreditCard,
  Banknote,
  Wallet,
  Link as LinkIcon,
  Zap,
  Timer,
  RefreshCw,
  Shield,
  ChevronRight,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  FileText,
  Receipt,
  Building,
  UserPlus,
  Settings,
  BarChart3,
  PlusCircle,
  Eye,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  CheckSquare,
  Square,
  IndentDecrease
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function AdminPayoutsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [bulkMode, setBulkMode] = useState(false);
  const [selectedPayouts, setSelectedPayouts] = useState<number[]>([]);
  const [showCreatePayout, setShowCreatePayout] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [showPayoutDetails, setShowPayoutDetails] = useState(false);
  const [selectedPayout, setSelectedPayout] = useState<any>(null);
  const [payoutType, setPayoutType] = useState("all");
  const [payoutStatus, setPayoutStatus] = useState("all");
  const [selectedTab, setSelectedTab] = useState("overview");

  // Analytics data
  const payoutStats = [
    {
      title: "Total Payouts",
      value: "$156,890",
      change: "+18.2%",
      icon: DollarSign,
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      subtitle: "This Month"
    },
    {
      title: "Active Recipients",
      value: "48",
      change: "+5 new",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      subtitle: "Team Members"
    },
    {
      title: "Processing Time",
      value: "< 2 min",
      change: "-15s avg",
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      subtitle: "Instant Payouts"
    },
    {
      title: "Success Rate",
      value: "99.8%",
      change: "+0.2%",
      icon: Shield,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      subtitle: "Reliability"
    }
  ];

  // Sample payout data
  const pendingPayouts = [
    {
      id: 1,
      recipient: "Alex Chen",
      email: "alex@team.com",
      amount: 3200,
      type: "salary",
      purpose: "Monthly Salary - January 2025",
      dueDate: "2025-01-30",
      method: "bank",
      status: "pending",
      priority: "high"
    },
    {
      id: 2,
      recipient: "Sarah Kim",
      email: "sarah@team.com",
      amount: 2800,
      type: "contract",
      purpose: "Contract Payment - Tournament Win",
      dueDate: "2025-01-28",
      method: "wallet",
      status: "scheduled",
      priority: "normal"
    },
    {
      id: 3,
      recipient: "Mike Johnson",
      email: "mike@team.com",
      amount: 1500,
      type: "bonus",
      purpose: "Performance Bonus Q4",
      dueDate: "2025-01-29",
      method: "card",
      status: "review",
      priority: "normal"
    }
  ];

  const payoutHistory = [
    {
      id: 101,
      recipient: "Team Alpha",
      count: 12,
      totalAmount: 38400,
      date: "2025-01-15",
      status: "completed",
      method: "bulk",
      processingTime: "1m 45s"
    },
    {
      id: 102,
      recipient: "David Lee",
      count: 1,
      totalAmount: 3500,
      date: "2025-01-14",
      status: "completed",
      method: "instant",
      processingTime: "32s"
    }
  ];

  // Chart data
  const payoutTrendData = [
    { date: "Jan 1", amount: 12500, count: 8 },
    { date: "Jan 5", amount: 18200, count: 12 },
    { date: "Jan 10", amount: 22800, count: 15 },
    { date: "Jan 15", amount: 35600, count: 22 },
    { date: "Jan 20", amount: 42300, count: 28 },
    { date: "Jan 25", amount: 51200, count: 35 }
  ];

  const payoutMethodData = [
    { name: "Bank Transfer", value: 45, color: "#10b981" },
    { name: "Digital Wallet", value: 30, color: "#3b82f6" },
    { name: "Debit Card", value: 20, color: "#f59e0b" },
    { name: "Crypto", value: 5, color: "#8b5cf6" }
  ];

  const handleBulkSelect = (payoutId: number) => {
    setSelectedPayouts(prev => 
      prev.includes(payoutId) 
        ? prev.filter(id => id !== payoutId)
        : [...prev, payoutId]
    );
  };

  const handleSelectAll = () => {
    if (selectedPayouts.length === pendingPayouts.length) {
      setSelectedPayouts([]);
    } else {
      setSelectedPayouts(pendingPayouts.map(p => p.id));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'pending': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'scheduled': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'review': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'failed': return 'text-red-400 bg-red-500/10 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'bank': return Building;
      case 'wallet': return Wallet;
      case 'card': return CreditCard;
      case 'crypto': return Globe;
      default: return DollarSign;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
              <Zap className="w-8 h-8 mr-3 text-yellow-400" />
              Smart Payouts
            </h1>
            <p className="text-white/70">Instant salary & contract payments powered by AI</p>
          </div>
          <div className="flex items-center gap-3">
            {bulkMode && selectedPayouts.length > 0 && (
              <div className="flex items-center gap-2 px-4 py-2 glass border border-yellow-500/30 text-yellow-400">
                <CheckSquare className="w-4 h-4" />
                <span>{selectedPayouts.length} selected</span>
              </div>
            )}
            <Button
              variant="outline"
              className="glass border border-white/10 hover:border-red-500/50 hover:shadow-glow"
              onClick={() => setBulkMode(!bulkMode)}
            >
              {bulkMode ? (
                <>
                  <XCircle className="w-4 h-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <CheckSquare className="w-4 h-4 mr-2" />
                  Bulk Select
                </>
              )}
            </Button>
            <Button
              variant="outline"
              className="glass border border-white/10 hover:border-red-500/50 hover:shadow-glow"
              onClick={() => setShowBulkUpload(true)}
            >
              <Upload className="w-4 h-4 mr-2" />
              Bulk Upload
            </Button>
            <Button 
              className="btn-primary hover:shadow-glow"
              onClick={() => setShowCreatePayout(true)}
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Create Payout
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {payoutStats.map((stat, index) => (
            <Card key={index} className={`glass-strong border ${stat.borderColor} hover:scale-105 transition-all duration-300 group cursor-pointer`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 ${stat.bgColor} rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge className={`${stat.bgColor} ${stat.color} border-none`}>
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-white/60 text-sm">{stat.title}</p>
                <p className="text-white/40 text-xs mt-1">{stat.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="glass border border-white/10 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="pending" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
              <Clock className="w-4 h-4 mr-2" />
              Pending ({pendingPayouts.length})
            </TabsTrigger>
            <TabsTrigger value="scheduled" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
              <Calendar className="w-4 h-4 mr-2" />
              Scheduled
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-red-500 data-[state=active]:text-white">
              <Receipt className="w-4 h-4 mr-2" />
              History
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Payout Trend Chart */}
              <Card className="glass-strong border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Payout Trends</span>
                    <Select defaultValue="week">
                      <SelectTrigger className="w-[120px] glass">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="week">This Week</SelectItem>
                        <SelectItem value="month">This Month</SelectItem>
                        <SelectItem value="quarter">This Quarter</SelectItem>
                      </SelectContent>
                    </Select>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={payoutTrendData}>
                      <defs>
                        <linearGradient id="payoutGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                      <XAxis dataKey="date" stroke="#ffffff60" />
                      <YAxis stroke="#ffffff60" />
                      <RechartsTooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.8)', 
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px'
                        }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#ef4444" 
                        strokeWidth={2}
                        fill="url(#payoutGradient)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Payment Methods Chart */}
              <Card className="glass-strong border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Payment Methods</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={payoutMethodData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {payoutMethodData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Timer className="w-8 h-8 text-yellow-400 group-hover:scale-110 transition-transform" />
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Instant Payouts</h3>
                  <p className="text-white/60 text-sm mb-4">Send money in under 2 minutes</p>
                  <Button className="w-full btn-primary">
                    Send Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <LinkIcon className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Payout Links</h3>
                  <p className="text-white/60 text-sm mb-4">Share secure payment links</p>
                  <Button className="w-full glass border border-white/10 hover:border-red-500/50">
                    Create Link
                  </Button>
                </CardContent>
              </Card>

              <Card className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <RefreshCw className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Auto Payroll</h3>
                  <p className="text-white/60 text-sm mb-4">Schedule recurring payments</p>
                  <Button className="w-full glass border border-white/10 hover:border-red-500/50">
                    Configure
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                <Input
                  placeholder="Search by name, email, or purpose..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 glass"
                />
              </div>
              <Select value={payoutType} onValueChange={setPayoutType}>
                <SelectTrigger className="w-[180px] glass">
                  <SelectValue placeholder="Payout Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="salary">Salary</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="bonus">Bonus</SelectItem>
                  <SelectItem value="reimbursement">Reimbursement</SelectItem>
                </SelectContent>
              </Select>
              <Select value={payoutStatus} onValueChange={setPayoutStatus}>
                <SelectTrigger className="w-[180px] glass">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="review">Under Review</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bulk Actions */}
            {bulkMode && selectedPayouts.length > 0 && (
              <Card className="glass-strong border border-yellow-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Checkbox 
                        checked={selectedPayouts.length === pendingPayouts.length}
                        onCheckedChange={handleSelectAll}
                      />
                      <span className="text-white">
                        {selectedPayouts.length} of {pendingPayouts.length} selected
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button variant="outline" className="glass">
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule
                      </Button>
                      <Button className="bg-green-500 hover:bg-green-600 text-white">
                        <Send className="w-4 h-4 mr-2" />
                        Process Selected
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pending Payouts List */}
            <div className="space-y-4">
              {pendingPayouts.map((payout) => (
                <Card 
                  key={payout.id} 
                  className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {bulkMode && (
                          <Checkbox
                            checked={selectedPayouts.includes(payout.id)}
                            onCheckedChange={() => handleBulkSelect(payout.id)}
                          />
                        )}
                        <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-white/10 border border-white/30 flex items-center justify-center">
                          <span className="text-white font-bold">
                            {payout.recipient.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">{payout.recipient}</h3>
                          <p className="text-white/60 text-sm">{payout.email}</p>
                          <p className="text-white/80 text-sm mt-1">{payout.purpose}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-white">
                            ${payout.amount.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className={getStatusColor(payout.status)}>
                              {payout.status}
                            </Badge>
                            {payout.priority === 'high' && (
                              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                                High Priority
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="glass border-white/10 hover:border-red-500/50"
                                  onClick={() => {
                                    setSelectedPayout(payout);
                                    setShowPayoutDetails(true);
                                  }}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>View Details</TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" size="icon" className="glass">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="glass">
                              <DropdownMenuItem>
                                <Send className="w-4 h-4 mr-2" />
                                Process Now
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Calendar className="w-4 h-4 mr-2" />
                                Schedule
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <LinkIcon className="w-4 h-4 mr-2" />
                                Create Link
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-400">
                                <XCircle className="w-4 h-4 mr-2" />
                                Cancel
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Scheduled Tab */}
          <TabsContent value="scheduled" className="space-y-6">
            <Card className="glass-strong border border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Scheduled Payouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">No scheduled payouts</p>
                  <p className="text-white/40 text-sm mt-2">
                    Schedule payouts to process automatically at a future date
                  </p>
                  <Button className="mt-4 btn-primary">
                    Schedule Payout
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <div className="space-y-4">
              {payoutHistory.map((batch) => (
                <Card key={batch.id} className="glass-strong border border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 bg-green-500/10 rounded-lg`}>
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">
                            {batch.count > 1 ? `${batch.recipient} (${batch.count} recipients)` : batch.recipient}
                          </h3>
                          <p className="text-white/60 text-sm">{batch.date}</p>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="text-white/40 text-sm">
                              Processing: {batch.processingTime}
                            </span>
                            {batch.method === 'bulk' && (
                              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                Bulk Transfer
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-white">
                            ${batch.totalAmount.toLocaleString()}
                          </p>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            Completed
                          </Badge>
                        </div>
                        
                        <Button variant="outline" size="icon" className="glass">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Create Payout Modal */}
        <Dialog open={showCreatePayout} onOpenChange={setShowCreatePayout}>
          <DialogContent className="glass-strong border border-white/10 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center">
                <Zap className="w-6 h-6 mr-2 text-yellow-400" />
                Create Instant Payout
              </DialogTitle>
              <DialogDescription className="text-white/60">
                Send money instantly to team members or contractors
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              {/* Quick Templates */}
              <div>
                <label className="text-sm text-white/80 mb-2 block">Quick Templates</label>
                <div className="grid grid-cols-3 gap-3">
                  <Button variant="outline" className="glass justify-start">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Salary
                  </Button>
                  <Button variant="outline" className="glass justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Contract
                  </Button>
                  <Button variant="outline" className="glass justify-start">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Bonus
                  </Button>
                </div>
              </div>

              {/* Recipient Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-white/80 mb-2 block">Recipient</label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select team member" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alex">Alex Chen - ProGamer_Alex</SelectItem>
                      <SelectItem value="sarah">Sarah Kim - SK_Gaming</SelectItem>
                      <SelectItem value="mike">Mike Johnson - MikeTheStriker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm text-white/80 mb-2 block">Payment Method</label>
                  <Select>
                    <SelectTrigger className="glass">
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bank">Bank Transfer</SelectItem>
                      <SelectItem value="wallet">Digital Wallet</SelectItem>
                      <SelectItem value="card">Debit Card</SelectItem>
                      <SelectItem value="crypto">Cryptocurrency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Amount and Purpose */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-white/80 mb-2 block">Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                    <Input
                      type="number"
                      placeholder="0.00"
                      className="pl-10 glass text-2xl font-bold"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm text-white/80 mb-2 block">Purpose</label>
                  <Input
                    placeholder="e.g., Monthly Salary - January 2025"
                    className="glass"
                  />
                </div>
              </div>

              {/* Advanced Options */}
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm text-white/80">Advanced Options</label>
                  <ChevronRight className="w-4 h-4 text-white/40" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="instant" />
                    <label htmlFor="instant" className="text-sm text-white/80 cursor-pointer">
                      Process instantly (&lt; 2 min)
                    </label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox id="notify" defaultChecked />
                    <label htmlFor="notify" className="text-sm text-white/80 cursor-pointer">
                      Send notification to recipient
                    </label>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4">
                <Button variant="outline" className="glass" onClick={() => setShowCreatePayout(false)}>
                  Cancel
                </Button>
                <div className="flex items-center gap-3">
                  <Button variant="outline" className="glass">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule
                  </Button>
                  <Button className="btn-primary">
                    <Send className="w-4 h-4 mr-2" />
                    Send Now
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Payout Details Modal */}
        <Modal open={showPayoutDetails} onOpenChange={setShowPayoutDetails}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-green-400" />
                Payout Details
              </ModalTitle>
              <ModalDescription>
                Review payout information and processing details
              </ModalDescription>
            </ModalHeader>
            
            {selectedPayout && (
              <ModalBody>
                {/* User Info Section */}
                <ModalCard color="blue" className="mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 flex items-center justify-center text-lg font-bold">
                        {selectedPayout.recipient.split(' ').map((n: string) => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">{selectedPayout.recipient}</h3>
                        <p className="text-gray-400 text-sm">{selectedPayout.email}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(selectedPayout.status) + ' px-3 py-1'}>
                      {selectedPayout.status}
                    </Badge>
                  </div>
                </ModalCard>

                {/* Payment Details Section */}
                <div className="space-y-4">
                  <ModalInfoRow 
                    label="Amount" 
                    value={
                      <span className="text-2xl font-bold text-white">
                        ${selectedPayout.amount.toLocaleString()}
                      </span>
                    } 
                  />
                  
                  <ModalDivider />
                  
                  <ModalInfoRow 
                    label="Type" 
                    value={
                      <Badge className="bg-white/10 text-white border-white/20">
                        {selectedPayout.type}
                      </Badge>
                    } 
                  />
                  
                  <ModalInfoRow 
                    label="Purpose" 
                    value={selectedPayout.purpose} 
                  />
                  
                  <ModalInfoRow 
                    label="Due Date" 
                    value={selectedPayout.dueDate} 
                  />
                  
                  <ModalInfoRow 
                    label="Payment Method" 
                    value={
                      <div className="flex items-center gap-2">
                      {(() => {
                        const Icon = getMethodIcon(selectedPayout.method);
                        return <Icon className="w-4 h-4 text-white/60" />;
                      })()}
                        <span className="text-white capitalize">{selectedPayout.method}</span>
                      </div>
                    } 
                  />
                </div>
              </ModalBody>
            )}
            {selectedPayout && (
              <ModalFooter>
                <Button variant="outline" className="glass">
                  <LinkIcon className="w-4 h-4 mr-2" />
                  Create Link
                </Button>
                <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white">
                  <Send className="w-4 h-4 mr-2" />
                  Process Now
                </Button>
              </ModalFooter>
            )}
          </ModalContent>
        </Modal>

        {/* Bulk Upload Modal */}
        <Dialog open={showBulkUpload} onOpenChange={setShowBulkUpload}>
          <DialogContent className="glass-strong border border-white/10 text-white max-w-xl">
            <DialogHeader>
              <DialogTitle className="text-2xl">Bulk Upload Payouts</DialogTitle>
              <DialogDescription className="text-white/60">
                Upload a CSV file with payout details
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6 py-4">
              <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/80 mb-2">Drop your CSV file here or click to browse</p>
                <p className="text-white/40 text-sm mb-4">Supports: CSV, XLS, XLSX (Max 10MB)</p>
                <Button variant="outline" className="glass">
                  Select File
                </Button>
              </div>
              
              <div className="flex items-center justify-between">
                <Button variant="ghost" className="text-white/60 hover:text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
                <Button className="btn-primary">
                  Upload & Process
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}