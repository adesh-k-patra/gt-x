import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogBody } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Landmark,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Send,
  ArrowUpRight,
  ArrowDownRight,
  PiggyBank,
  Wallet,
  CreditCard,
  Building,
  Users,
  Shield,
  Clock,
  Activity,
  AlertCircle,
  Filter,
  Download,
  Calendar,
  ChevronRight,
  Zap,
  Target,
  Banknote,
  Coins,
  Receipt,
  Calculator,
  LineChart as LineChartIcon,
  PieChart,
  BarChart3,
  Info,
  User,
  UserCheck,
  Trophy,
  Gift,
  Briefcase,
  FileText,
  RefreshCw,
  CheckCircle,
  XCircle,
  Search,
  ArrowRight,
  ExternalLink,
  Smartphone,
  Mail,
  Phone
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface TeamMember {
  id: number;
  name: string;
  gamerTag: string;
  role: string;
  profilePicture?: string;
  paymentMethods: {
    bank?: string;
    upi?: string;
    wallet?: string;
  };
  recentPayouts: number;
  totalPaid: number;
}

interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  description: string;
  date: string;
  from?: string;
  to?: string;
  status: 'completed' | 'pending' | 'failed';
  category: string;
}

export default function TreasuryNewPage() {
  const [transferModal, setTransferModal] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState<TeamMember | null>(null);
  const [transferAmount, setTransferAmount] = useState("");
  const [transferReason, setTransferReason] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [activeTimeRange, setActiveTimeRange] = useState('month');
  const { toast } = useToast();

  // Mock data
  const treasuryBalance = 145678.90;
  const monthlyIncome = 45200.00;
  const monthlyExpenses = 32450.00;
  const netCashFlow = monthlyIncome - monthlyExpenses;
  const healthScore = 87;

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Alex Chen",
      gamerTag: "ProGamer_Alex",
      role: "Pro Player",
      paymentMethods: {
        bank: "Chase Bank ••••1234",
        upi: "alexchen@paytm",
        wallet: "PayPal"
      },
      recentPayouts: 3,
      totalPaid: 12500
    },
    {
      id: 2,
      name: "Sarah Williams",
      gamerTag: "ShadowStrike",
      role: "Content Creator",
      paymentMethods: {
        bank: "Wells Fargo ••••5678",
        upi: "sarah.w@gpay",
      },
      recentPayouts: 2,
      totalPaid: 8750
    },
    {
      id: 3,
      name: "Marcus Johnson",
      gamerTag: "ThunderBolt",
      role: "Coach",
      paymentMethods: {
        bank: "Bank of America ••••9012",
        wallet: "Venmo"
      },
      recentPayouts: 1,
      totalPaid: 6200
    },
    {
      id: 4,
      name: "Emma Rodriguez",
      gamerTag: "PhoenixRise",
      role: "Analyst",
      paymentMethods: {
        upi: "emma.r@phonepe",
        wallet: "Cash App"
      },
      recentPayouts: 2,
      totalPaid: 5400
    }
  ];

  const recentTransactions: Transaction[] = [
    {
      id: "TXN001",
      type: "income",
      amount: 15000,
      description: "Tournament Prize - Valorant Champions",
      date: "2025-06-28",
      status: "completed",
      category: "Prize Money"
    },
    {
      id: "TXN002",
      type: "transfer",
      amount: 2500,
      description: "Performance Bonus",
      date: "2025-06-27",
      to: "ProGamer_Alex",
      status: "completed",
      category: "Bonus"
    },
    {
      id: "TXN003",
      type: "expense",
      amount: 4800,
      description: "Equipment Purchase - Gaming Setup",
      date: "2025-06-26",
      status: "completed",
      category: "Equipment"
    },
    {
      id: "TXN004",
      type: "income",
      amount: 8000,
      description: "Sponsorship Payment - Red Bull",
      date: "2025-06-25",
      status: "completed",
      category: "Sponsorship"
    },
    {
      id: "TXN005",
      type: "transfer",
      amount: 1800,
      description: "Monthly Salary",
      date: "2025-06-25",
      to: "ShadowStrike",
      status: "pending",
      category: "Salary"
    }
  ];

  const cashFlowData = [
    { month: 'Jan', income: 42000, expenses: 28000, net: 14000 },
    { month: 'Feb', income: 38000, expenses: 31000, net: 7000 },
    { month: 'Mar', income: 45000, expenses: 29000, net: 16000 },
    { month: 'Apr', income: 52000, expenses: 33000, net: 19000 },
    { month: 'May', income: 48000, expenses: 35000, net: 13000 },
    { month: 'Jun', income: 45200, expenses: 32450, net: 12750 },
  ];

  const expenseBreakdown = [
    { name: 'Salaries', value: 18500, color: '#8B5CF6' },
    { name: 'Equipment', value: 6200, color: '#3B82F6' },
    { name: 'Travel', value: 4300, color: '#10B981' },
    { name: 'Marketing', value: 2450, color: '#F59E0B' },
    { name: 'Other', value: 1000, color: '#6B7280' },
  ];

  const handleTransfer = () => {
    if (!selectedRecipient || !transferAmount || !transferReason || !paymentMethod) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    apiRequest("POST", "/api/admin/treasury/transfer", {
      recipientId: selectedRecipient.id,
      amount: parseFloat(transferAmount),
      reason: transferReason,
      paymentMethod
    })
      .then(() => {
        toast({
          title: "Transfer Successful",
          description: `$${transferAmount} has been transferred to ${selectedRecipient.gamerTag} via ${paymentMethod}`,
        });
        setTransferModal(false);
        setSelectedRecipient(null);
        setTransferAmount("");
        setTransferReason("");
        setPaymentMethod("");
      })
      .catch(error => {
        toast({
          title: "Transfer Failed",
          description: error.message || "Failed to process transfer. Please try again.",
          variant: "destructive"
        });
      });
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'income': return <ArrowDownRight className="w-4 h-4" />;
      case 'expense': return <ArrowUpRight className="w-4 h-4" />;
      case 'transfer': return <Send className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'income': return 'text-green-400';
      case 'expense': return 'text-red-400';
      case 'transfer': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <AdminLayout>
      <div className="p-8 max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Treasury & Finance
            </h1>
            <p className="text-gray-400 mt-2">Manage your organization's financial operations</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="glass border-white/10 hover:bg-white/10"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button
              onClick={() => setTransferModal(true)}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Send className="w-4 h-4 mr-2" />
              New Transfer
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="glass-card bg-gray-800/50 border-gray-700 hover:shadow-glow transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-purple-500/20">
                  <Landmark className="w-6 h-6 text-purple-400" />
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-0">
                  +12.5%
                </Badge>
              </div>
              <h3 className="text-gray-400 text-sm">Total Balance</h3>
              <p className="text-3xl font-bold text-white">${treasuryBalance.toLocaleString()}</p>
              <Progress value={healthScore} className="mt-3" />
              <p className="text-xs text-gray-500 mt-1">Health Score: {healthScore}%</p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gray-800/50 border-gray-700 hover:shadow-glow transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-green-500/20">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-0">
                  +8.3%
                </Badge>
              </div>
              <h3 className="text-gray-400 text-sm">Monthly Income</h3>
              <p className="text-3xl font-bold text-white">${monthlyIncome.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-2">From 5 income sources</p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gray-800/50 border-gray-700 hover:shadow-glow transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-red-500/20">
                  <TrendingDown className="w-6 h-6 text-red-400" />
                </div>
                <Badge className="bg-red-500/20 text-red-400 border-0">
                  -3.2%
                </Badge>
              </div>
              <h3 className="text-gray-400 text-sm">Monthly Expenses</h3>
              <p className="text-3xl font-bold text-white">${monthlyExpenses.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-2">Across 8 categories</p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gray-800/50 border-gray-700 hover:shadow-glow transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-blue-500/20">
                  <Activity className="w-6 h-6 text-blue-400" />
                </div>
                <Badge className={`${netCashFlow > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'} border-0`}>
                  {netCashFlow > 0 ? '+' : ''}{((netCashFlow / monthlyIncome) * 100).toFixed(1)}%
                </Badge>
              </div>
              <h3 className="text-gray-400 text-sm">Net Cash Flow</h3>
              <p className={`text-3xl font-bold ${netCashFlow > 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${Math.abs(netCashFlow).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                {netCashFlow > 0 ? 'Positive cash flow' : 'Negative cash flow'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cash Flow Chart */}
          <Card className="glass-card bg-gray-800/50 border-gray-700 lg:col-span-2">
            <CardHeader className="border-b border-gray-700">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white">Cash Flow Analysis</CardTitle>
                <div className="flex items-center gap-2">
                  {['week', 'month', 'quarter', 'year'].map((range) => (
                    <Button
                      key={range}
                      size="sm"
                      variant={activeTimeRange === range ? "default" : "ghost"}
                      onClick={() => setActiveTimeRange(range)}
                      className={activeTimeRange === range ? "bg-purple-600" : "text-gray-400"}
                    >
                      {range.charAt(0).toUpperCase() + range.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={cashFlowData}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="income" 
                    stroke="#10B981" 
                    fillOpacity={1} 
                    fill="url(#colorIncome)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    stroke="#EF4444" 
                    fillOpacity={1} 
                    fill="url(#colorExpenses)" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="net" 
                    stroke="#8B5CF6" 
                    strokeWidth={2}
                    dot={{ fill: '#8B5CF6' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Expense Breakdown */}
          <Card className="glass-card bg-gray-800/50 border-gray-700">
            <CardHeader className="border-b border-gray-700">
              <CardTitle className="text-white">Expense Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={300}>
                <RechartsChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: $${entry.value.toLocaleString()}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Team Members & Quick Transfer */}
        <Card className="glass-card bg-gray-800/50 border-gray-700">
          <CardHeader className="border-b border-gray-700">
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <Users className="w-5 h-5" />
                Team Members & Quick Transfer
              </CardTitle>
              <Button
                size="sm"
                variant="outline"
                className="glass border-white/10"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="glass-card p-4 border border-white/10 hover:border-purple-500/30 transition-all cursor-pointer group"
                  onClick={() => {
                    setSelectedRecipient(member);
                    setTransferModal(true);
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-white font-medium">{member.gamerTag}</p>
                      <p className="text-gray-400 text-sm">{member.role}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Recent Payouts</span>
                      <span className="text-white">{member.recentPayouts}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Total Paid</span>
                      <span className="text-green-400">${member.totalPaid.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <Button
                    size="sm"
                    className="w-full mt-3 glass border border-white/10 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all"
                  >
                    <Send className="w-3 h-3 mr-2" />
                    Quick Transfer
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="glass-card bg-gray-800/50 border-gray-700">
          <CardHeader className="border-b border-gray-700">
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Recent Transactions
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" className="glass border-white/10">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button size="sm" variant="outline" className="glass border-white/10">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Transaction</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-700/50 hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-gray-800 ${getTransactionColor(transaction.type)}`}>
                            {getTransactionIcon(transaction.type)}
                          </div>
                          <div>
                            <p className="text-white font-medium">{transaction.description}</p>
                            {transaction.to && (
                              <p className="text-gray-400 text-sm">To: {transaction.to}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`font-bold text-lg ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className="glass border-white/10 text-gray-300">
                          {transaction.category}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {new Date(transaction.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`
                          ${transaction.status === 'completed' ? 'bg-green-500/20 text-green-400' : ''}
                          ${transaction.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : ''}
                          ${transaction.status === 'failed' ? 'bg-red-500/20 text-red-400' : ''}
                          border-0
                        `}>
                          {transaction.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {transaction.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                          {transaction.status === 'failed' && <XCircle className="w-3 h-3 mr-1" />}
                          {transaction.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transfer Modal */}
      <Dialog open={transferModal} onOpenChange={setTransferModal}>
        <DialogContent className="glass-card bg-gray-900 border-white/20 max-w-2xl">
          <DialogHeader className="border-b border-white/10 pb-4">
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Fund Transfer
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Transfer funds to team members or external recipients
            </DialogDescription>
          </DialogHeader>
          
          <DialogBody className="space-y-6">
            {/* Recipient Selection */}
            <div className="space-y-2">
              <Label className="text-white">Select Recipient</Label>
              {selectedRecipient ? (
                <div className="glass-card p-4 bg-purple-500/10 border border-purple-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                        {selectedRecipient.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-white font-medium">{selectedRecipient.name}</p>
                        <p className="text-sm text-gray-400">{selectedRecipient.gamerTag} • {selectedRecipient.role}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedRecipient(null)}
                      className="text-gray-400 hover:text-white"
                    >
                      Change
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {teamMembers.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => setSelectedRecipient(member)}
                      className="glass-card p-3 border border-white/10 hover:border-purple-500/30 transition-all text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{member.gamerTag}</p>
                          <p className="text-xs text-gray-400">{member.role}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Transfer Amount */}
            <div className="space-y-2">
              <Label className="text-white">Transfer Amount</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="number"
                  placeholder="0.00"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              {transferAmount && (
                <p className="text-sm text-gray-400">
                  Available balance: ${treasuryBalance.toLocaleString()}
                </p>
              )}
            </div>

            {/* Transfer Reason */}
            <div className="space-y-2">
              <Label className="text-white">Reason for Transfer</Label>
              <Select value={transferReason} onValueChange={setTransferReason}>
                <SelectTrigger className="bg-white/5 border-white/10 text-white">
                  <SelectValue placeholder="Select a reason" />
                </SelectTrigger>
                <SelectContent className="bg-gray-900 border-white/20">
                  <SelectItem value="salary">Salary Payment</SelectItem>
                  <SelectItem value="bonus">Performance Bonus</SelectItem>
                  <SelectItem value="prize">Tournament Prize</SelectItem>
                  <SelectItem value="reimbursement">Expense Reimbursement</SelectItem>
                  <SelectItem value="advance">Salary Advance</SelectItem>
                  <SelectItem value="sponsorship">Sponsorship Share</SelectItem>
                  <SelectItem value="equipment">Equipment Purchase</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Payment Method */}
            {selectedRecipient && (
              <div className="space-y-2">
                <Label className="text-white">Payment Method</Label>
                <div className="grid grid-cols-1 gap-3">
                  {selectedRecipient.paymentMethods.bank && (
                    <button
                      onClick={() => setPaymentMethod('bank')}
                      className={`glass-card p-4 border transition-all text-left ${
                        paymentMethod === 'bank' 
                          ? 'border-purple-500/50 bg-purple-500/10' 
                          : 'border-white/10 hover:border-purple-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Building className="w-5 h-5 text-purple-400" />
                        <div>
                          <p className="text-white font-medium">Bank Transfer</p>
                          <p className="text-sm text-gray-400">{selectedRecipient.paymentMethods.bank}</p>
                        </div>
                      </div>
                    </button>
                  )}
                  {selectedRecipient.paymentMethods.upi && (
                    <button
                      onClick={() => setPaymentMethod('upi')}
                      className={`glass-card p-4 border transition-all text-left ${
                        paymentMethod === 'upi' 
                          ? 'border-blue-500/50 bg-blue-500/10' 
                          : 'border-white/10 hover:border-blue-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-blue-400" />
                        <div>
                          <p className="text-white font-medium">UPI Transfer</p>
                          <p className="text-sm text-gray-400">{selectedRecipient.paymentMethods.upi}</p>
                        </div>
                      </div>
                    </button>
                  )}
                  {selectedRecipient.paymentMethods.wallet && (
                    <button
                      onClick={() => setPaymentMethod('wallet')}
                      className={`glass-card p-4 border transition-all text-left ${
                        paymentMethod === 'wallet' 
                          ? 'border-green-500/50 bg-green-500/10' 
                          : 'border-white/10 hover:border-green-500/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Wallet className="w-5 h-5 text-green-400" />
                        <div>
                          <p className="text-white font-medium">Digital Wallet</p>
                          <p className="text-sm text-gray-400">{selectedRecipient.paymentMethods.wallet}</p>
                        </div>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="space-y-2">
              <Label className="text-white">Additional Notes (Optional)</Label>
              <Textarea
                placeholder="Add any notes about this transfer..."
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 min-h-[80px]"
              />
            </div>

            {/* Transfer Summary */}
            {transferAmount && selectedRecipient && paymentMethod && (
              <Card className="glass-card bg-purple-500/10 border-purple-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Info className="w-5 h-5 text-purple-400" />
                    <h4 className="text-white font-semibold">Transfer Summary</h4>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Amount:</span>
                      <span className="text-white font-medium">${parseFloat(transferAmount).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">To:</span>
                      <span className="text-white">{selectedRecipient.gamerTag}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Method:</span>
                      <span className="text-white">{paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Processing Time:</span>
                      <span className="text-white">Instant</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </DialogBody>

          <DialogFooter className="border-t border-white/10 pt-4">
            <Button
              variant="outline"
              onClick={() => {
                setTransferModal(false);
                setSelectedRecipient(null);
                setTransferAmount("");
                setTransferReason("");
                setPaymentMethod("");
              }}
              className="glass border-white/10 hover:bg-white/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleTransfer}
              disabled={!selectedRecipient || !transferAmount || !transferReason || !paymentMethod}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              <Send className="w-4 h-4 mr-2" />
              Transfer Funds
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}