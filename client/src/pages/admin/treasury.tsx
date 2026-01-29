import React, { useState } from 'react';
import AdminLayout from '@/components/layouts/admin-layout';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Building2, 
  DollarSign, 
  Send, 
  TrendingUp, 
  Users, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertCircle,
  Check,
  X,
  Search,
  Filter,
  Download,
  ChevronRight,
  CreditCard,
  Smartphone,
  Building,
  Zap,
  Activity,
  PiggyBank
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { DialogBody, DialogFooter } from '@/components/ui/dialog';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

// Mock data
const treasuryData = {
  totalBalance: 2847650,
  availableBalance: 2347650,
  lockedFunds: 500000,
  monthlyInflow: 850000,
  monthlyOutflow: 620000,
  pendingPayouts: 125000
};

const cashFlowData = [
  { month: 'Jan', inflow: 750000, outflow: 520000, net: 230000 },
  { month: 'Feb', inflow: 820000, outflow: 580000, net: 240000 },
  { month: 'Mar', inflow: 900000, outflow: 650000, net: 250000 },
  { month: 'Apr', inflow: 780000, outflow: 600000, net: 180000 },
  { month: 'May', inflow: 850000, outflow: 620000, net: 230000 },
  { month: 'Jun', inflow: 920000, outflow: 680000, net: 240000 }
];

const fundAllocation = [
  { category: 'Operations', value: 45, amount: 1281442 },
  { category: 'Player Salaries', value: 30, amount: 854295 },
  { category: 'Marketing', value: 15, amount: 427147 },
  { category: 'Reserve', value: 10, amount: 284765 }
];

const recentTransfers = [
  { id: 1, recipient: 'John Doe', amount: 15000, reason: 'Performance Bonus', date: '2024-06-29', status: 'completed', method: 'bank' },
  { id: 2, recipient: 'Sarah Chen', amount: 8500, reason: 'Tournament Prize', date: '2024-06-28', status: 'completed', method: 'upi' },
  { id: 3, recipient: 'Team Alpha', amount: 50000, reason: 'Monthly Salary', date: '2024-06-28', status: 'processing', method: 'bank' },
  { id: 4, recipient: 'Mike Johnson', amount: 3200, reason: 'Equipment Reimbursement', date: '2024-06-27', status: 'completed', method: 'wallet' },
  { id: 5, recipient: 'Lisa Wong', amount: 12000, reason: 'Content Creation Fee', date: '2024-06-27', status: 'failed', method: 'bank' }
];

const teamMembers = [
  { id: 1, name: 'John Doe', role: 'Player', department: 'Esports', paymentMethods: ['bank', 'upi'] },
  { id: 2, name: 'Sarah Chen', role: 'Content Creator', department: 'Marketing', paymentMethods: ['bank', 'wallet'] },
  { id: 3, name: 'Mike Johnson', role: 'Coach', department: 'Esports', paymentMethods: ['bank'] },
  { id: 4, name: 'Lisa Wong', role: 'Manager', department: 'Operations', paymentMethods: ['bank', 'upi'] },
  { id: 5, name: 'Alex Kumar', role: 'Player', department: 'Esports', paymentMethods: ['upi', 'wallet'] }
];

const transferReasons = [
  'Monthly Salary',
  'Performance Bonus',
  'Tournament Prize',
  'Equipment Reimbursement',
  'Travel Expenses',
  'Content Creation Fee',
  'Sponsorship Revenue Share',
  'Emergency Advance',
  'Contract Signing Bonus',
  'Other'
];

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'];

export default function TreasuryPage() {
  const { toast } = useToast();
  const [showTransferDialog, setShowTransferDialog] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferReason, setTransferReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [transferNotes, setTransferNotes] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredTransfers = recentTransfers.filter(transfer => {
    const matchesSearch = transfer.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transfer.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || transfer.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'processing': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'failed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'bank': return <Building className="w-4 h-4" />;
      case 'upi': return <Smartphone className="w-4 h-4" />;
      case 'wallet': return <Wallet className="w-4 h-4" />;
      default: return <CreditCard className="w-4 h-4" />;
    }
  };

  const handleTransfer = () => {
    // Handle transfer logic
    apiRequest("POST", "/api/admin/treasury/transfer", {
      recipient: selectedRecipient,
      amount: parseFloat(transferAmount),
      reason: transferReason === 'Other' ? customReason : transferReason,
      paymentMethod,
      notes: transferNotes
    }).then(() => {
      toast({
        title: "Transfer Initiated",
        description: `₹${transferAmount} transfer to ${selectedRecipient} has been initiated successfully.`,
      });
      // Reset form
      setSelectedRecipient("");
      setTransferAmount("");
      setTransferReason("");
      setCustomReason("");
      setPaymentMethod("bank");
      setTransferNotes("");
      setShowTransferDialog(false);
    }).catch(error => {
      toast({
        title: "Transfer Failed",
        description: error.message || "Failed to process transfer. Please try again.",
        variant: "destructive",
      });
    });
    setShowTransferDialog(false);
    // Reset form
    setSelectedRecipient('');
    setTransferAmount('');
    setTransferReason('');
    setCustomReason('');
    setPaymentMethod('');
    setTransferNotes('');
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Treasury Management</h1>
            <p className="text-gray-400">Manage organization funds and transfers</p>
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
              onClick={() => setShowTransferDialog(true)}
              className="btn-primary"
            >
              <Send className="w-4 h-4 mr-2" />
              New Transfer
            </Button>
          </div>
        </div>

        {/* Treasury Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <PiggyBank className="w-6 h-6 text-purple-400" />
                </div>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  Total
                </Badge>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.totalBalance.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Total Balance</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-green-400" />
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  Available
                </Badge>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.availableBalance.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Available Funds</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-yellow-400" />
                </div>
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                  Locked
                </Badge>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.lockedFunds.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Locked Funds</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <ArrowDownRight className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs text-green-400">+12%</span>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.monthlyInflow.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Monthly Inflow</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <ArrowUpRight className="w-6 h-6 text-red-400" />
                </div>
                <span className="text-xs text-red-400">+8%</span>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.monthlyOutflow.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Monthly Outflow</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-400" />
                </div>
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  Pending
                </Badge>
              </div>
              <p className="text-2xl font-bold text-white">${treasuryData.pendingPayouts.toLocaleString()}</p>
              <p className="text-sm text-gray-400 mt-1">Pending Payouts</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cash Flow Chart */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-400" />
                Cash Flow Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={cashFlowData}>
                  <defs>
                    <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                    labelStyle={{ color: '#fff' }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="inflow" 
                    stroke="#10b981" 
                    fillOpacity={1} 
                    fill="url(#colorInflow)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="outflow" 
                    stroke="#ef4444" 
                    fillOpacity={1} 
                    fill="url(#colorOutflow)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Fund Allocation */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <PiggyBank className="w-5 h-5 text-blue-400" />
                Fund Allocation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={fundAllocation}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, value }) => `${category}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {fundAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                    formatter={(value: any, name: any, props: any) => [`$${props.payload.amount.toLocaleString()}`, props.payload.category]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transfers */}
        <Card className="glass-card border-white/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-white flex items-center gap-2">
                <Send className="w-5 h-5 text-purple-400" />
                Recent Transfers
              </CardTitle>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search transfers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-500 w-64"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/20">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredTransfers.map((transfer) => (
                <div 
                  key={transfer.id} 
                  className="glass-card p-4 border border-white/10 hover:border-purple-500/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        {getPaymentMethodIcon(transfer.method)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{transfer.recipient}</p>
                        <p className="text-sm text-gray-400">{transfer.reason}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-semibold text-white">
                          ${transfer.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-400">{transfer.date}</p>
                      </div>
                      <Badge className={getStatusColor(transfer.status)}>
                        {transfer.status === 'completed' && <Check className="w-3 h-3 mr-1" />}
                        {transfer.status === 'processing' && <Clock className="w-3 h-3 mr-1" />}
                        {transfer.status === 'failed' && <X className="w-3 h-3 mr-1" />}
                        {transfer.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transfer Dialog */}
        <Dialog open={showTransferDialog} onOpenChange={setShowTransferDialog}>
          <DialogContent className="glass-card bg-gray-900 border-white/20 max-w-2xl">
            <DialogHeader className="border-b border-white/10 pb-4">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                New Fund Transfer
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Transfer funds to team members or external recipients
              </DialogDescription>
            </DialogHeader>
            
            <DialogBody className="space-y-6">
              {/* Recipient Selection */}
              <div className="space-y-2">
                <Label className="text-white">Select Recipient</Label>
                <Select value={selectedRecipient} onValueChange={setSelectedRecipient}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                    <SelectValue placeholder="Choose a recipient" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/20">
                    {teamMembers.map((member) => (
                      <SelectItem key={member.id} value={member.name}>
                        <div className="flex items-center gap-2">
                          <span>{member.name}</span>
                          <span className="text-xs text-gray-400">({member.role})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Amount */}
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
              </div>

              {/* Transfer Reason */}
              <div className="space-y-2">
                <Label className="text-white">Reason for Transfer</Label>
                <Select value={transferReason} onValueChange={setTransferReason}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white">
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/20">
                    {transferReasons.map((reason) => (
                      <SelectItem key={reason} value={reason}>
                        {reason}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {transferReason === 'Other' && (
                  <Input
                    placeholder="Specify reason..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    className="mt-2 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                  />
                )}
              </div>

              {/* Payment Method */}
              {selectedRecipient && (
                <div className="space-y-2">
                  <Label className="text-white">Payment Method</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {teamMembers
                      .find(m => m.name === selectedRecipient)
                      ?.paymentMethods.map((method) => (
                        <button
                          key={method}
                          onClick={() => setPaymentMethod(method)}
                          className={`glass-card p-4 border ${
                            paymentMethod === method 
                              ? 'border-purple-500 bg-purple-500/20' 
                              : 'border-white/10 hover:border-purple-500/30'
                          } transition-all`}
                        >
                          <div className="flex flex-col items-center gap-2">
                            {method === 'bank' && <Building className="w-6 h-6 text-purple-400" />}
                            {method === 'upi' && <Smartphone className="w-6 h-6 text-blue-400" />}
                            {method === 'wallet' && <Wallet className="w-6 h-6 text-green-400" />}
                            <span className="text-sm text-white capitalize">{method}</span>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className="space-y-2">
                <Label className="text-white">Additional Notes (Optional)</Label>
                <Textarea
                  placeholder="Add any additional notes..."
                  value={transferNotes}
                  onChange={(e) => setTransferNotes(e.target.value)}
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 min-h-[100px]"
                />
              </div>

              {/* Summary */}
              {selectedRecipient && transferAmount && transferReason && paymentMethod && (
                <Card className="glass-card bg-purple-500/10 border-purple-500/30">
                  <CardContent className="p-4">
                    <h4 className="text-white font-semibold mb-3">Transfer Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Recipient:</span>
                        <span className="text-white">{selectedRecipient}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Amount:</span>
                        <span className="text-white font-semibold">${parseFloat(transferAmount || '0').toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Reason:</span>
                        <span className="text-white">{transferReason === 'Other' ? customReason : transferReason}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Payment Method:</span>
                        <span className="text-white capitalize">{paymentMethod}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </DialogBody>

            <DialogFooter className="border-t border-white/10 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowTransferDialog(false)}
                className="glass border-white/10 hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button
                onClick={handleTransfer}
                disabled={!selectedRecipient || !transferAmount || !transferReason || !paymentMethod}
                className="btn-primary"
              >
                <Zap className="w-4 h-4 mr-2" />
                Process Transfer
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}