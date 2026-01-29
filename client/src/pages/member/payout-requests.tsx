import { useState } from "react";
import { useLocation } from "wouter";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  DollarSign, 
  Send, 
  Clock, 
  CheckCircle,
  XCircle,
  AlertCircle,
  Wallet,
  CreditCard,
  Building,
  Receipt,
  Download,
  Eye,
  Plus,
  TrendingUp,
  Calendar,
  Filter,
  Search,
  FileText,
  Info,
  Zap,
  Shield,
  Link as LinkIcon,
  Timer,
  Banknote,
  ChevronRight,
  ArrowUpRight,
  Copy,
  ExternalLink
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

export default function MemberPayoutRequestsPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [requestType, setRequestType] = useState("salary");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [reason, setReason] = useState("");

  // Available balance
  const availableBalance = {
    total: 12500,
    pending: 3200,
    available: 9300,
    lastPayout: "2 days ago"
  };

  // Payout request history
  const payoutRequests = [
    {
      id: "PAY001",
      amount: 3200,
      type: "Monthly Salary",
      requestDate: "2025-01-25",
      status: "pending",
      method: "bank",
      description: "January 2025 Salary",
      estimatedArrival: "1-2 business days"
    },
    {
      id: "PAY002",
      amount: 1500,
      type: "Performance Bonus",
      requestDate: "2025-01-20",
      status: "completed",
      method: "wallet",
      description: "Q4 2024 Performance Bonus",
      completedDate: "2025-01-21",
      transactionId: "TXN789456"
    },
    {
      id: "PAY003",
      amount: 800,
      type: "Tournament Prize",
      requestDate: "2025-01-15",
      status: "completed",
      method: "card",
      description: "Valorant Championship Prize",
      completedDate: "2025-01-16",
      transactionId: "TXN456123"
    }
  ];

  // Quick stats
  const stats = [
    {
      title: "Available Balance",
      value: `$${availableBalance.available.toLocaleString()}`,
      icon: Wallet,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      subtitle: "Ready to withdraw"
    },
    {
      title: "Pending Payouts",
      value: `$${availableBalance.pending.toLocaleString()}`,
      icon: Clock,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/30",
      subtitle: "Being processed"
    },
    {
      title: "Total Earned",
      value: `$${availableBalance.total.toLocaleString()}`,
      icon: TrendingUp,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      subtitle: "This month"
    },
    {
      title: "Average Time",
      value: "< 2 hours",
      icon: Zap,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/30",
      subtitle: "Payout processing"
    }
  ];

  // Payout trend data
  const payoutTrendData = [
    { month: "Aug", amount: 2800 },
    { month: "Sep", amount: 3200 },
    { month: "Oct", amount: 3500 },
    { month: "Nov", amount: 2900 },
    { month: "Dec", amount: 4200 },
    { month: "Jan", amount: 3200 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'pending': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'processing': return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'failed': return 'text-red-400 bg-red-500/10 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'bank': return Building;
      case 'wallet': return Wallet;
      case 'card': return CreditCard;
      default: return DollarSign;
    }
  };

  const handleRequestPayout = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid payout amount.",
        variant: "destructive"
      });
      return;
    }

    if (!paymentMethod) {
      toast({
        title: "Payment Method Required",
        description: "Please select a payment method.",
        variant: "destructive"
      });
      return;
    }

    apiRequest("POST", "/api/member/payout-requests", {
      amount: parseFloat(amount),
      paymentMethod,
      reason,
      urgency: "normal"
    })
      .then(() => {
        toast({
          title: "Payout Request Submitted",
          description: "Your payout request has been submitted successfully.",
        });
        setShowRequestModal(false);
        setAmount("");
        setReason("");
        setPaymentMethod("bank");
      })
      .catch(error => {
        toast({
          title: "Request Failed",
          description: error.message || "Failed to submit payout request. Please try again.",
          variant: "destructive"
        });
      });
  };

  const filteredRequests = payoutRequests.filter(request => {
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    const matchesSearch = request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
              <Zap className="w-8 h-8 mr-3 text-yellow-400" />
              My Payouts
            </h1>
            <p className="text-white/70">Request and track your earnings payouts</p>
          </div>
          <Button 
            className="btn-primary hover:shadow-glow"
            onClick={() => setShowRequestModal(true)}
            disabled={availableBalance.available === 0}
          >
            <Plus className="w-4 h-4 mr-2" />
            Request Payout
          </Button>
        </div>

        {/* Balance Overview */}
        <Card className="glass-strong border border-white/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  ${availableBalance.available.toLocaleString()}
                </h3>
                <p className="text-white/60">Available for withdrawal</p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm">Total Balance</p>
                <p className="text-xl font-semibold text-white">
                  ${availableBalance.total.toLocaleString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <Timer className="w-5 h-5 text-yellow-400" />
              <div className="flex-1">
                <p className="text-white font-medium">Instant Payouts Available</p>
                <p className="text-white/60 text-sm">Get your money in less than 2 hours</p>
              </div>
              <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                Powered by GT Pay
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className={`glass-strong border ${stat.borderColor} hover:scale-105 transition-all duration-300 group cursor-pointer`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 ${stat.bgColor} rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  {stat.title === "Available Balance" && (
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-red-400 transition-colors" />
                  )}
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-white/60 text-sm">{stat.title}</p>
                <p className="text-white/40 text-xs mt-1">{stat.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payout Trend Chart */}
        <Card className="glass-strong border border-white/10">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span>Payout History</span>
              <Select defaultValue="6months">
                <SelectTrigger className="w-[140px] glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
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
                <XAxis dataKey="month" stroke="#ffffff60" />
                <YAxis stroke="#ffffff60" />
                <Tooltip 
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

        {/* Request History */}
        <Card className="glass-strong border border-white/10">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CardTitle className="text-white">Payout Requests</CardTitle>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 glass w-[200px]"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[140px] glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-4 glass border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    setSelectedRequest(request);
                    setShowDetailsModal(true);
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 ${
                      request.status === 'completed' ? 'bg-green-500/10' : 'bg-yellow-500/10'
                    } rounded-lg`}>
                      {(() => {
                        const Icon = getMethodIcon(request.method);
                        return <Icon className={`w-6 h-6 ${
                          request.status === 'completed' ? 'text-green-400' : 'text-yellow-400'
                        }`} />;
                      })()}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{request.type}</h4>
                      <p className="text-white/60 text-sm">{request.description}</p>
                      <p className="text-white/40 text-xs mt-1">
                        {request.requestDate} • {request.id}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xl font-bold text-white">
                        ${request.amount.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(request.status)}>
                        {request.status}
                      </Badge>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/40" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group"
            onClick={() => {
              toast({
                title: "Payout Links",
                description: "Create and share payout links feature coming soon!"
              });
            }}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <LinkIcon className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Payout Links</h3>
              <p className="text-white/60 text-sm">Create shareable payout links</p>
            </CardContent>
          </Card>

          <Card 
            className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group"
            onClick={() => {
              toast({
                title: "Downloading Tax Documents",
                description: "Your tax statements for 2024 are being prepared for download."
              });
            }}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Receipt className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Tax Documents</h3>
              <p className="text-white/60 text-sm">Download tax statements</p>
            </CardContent>
          </Card>

          <Card 
            className="glass-strong border border-white/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer group"
            onClick={() => setLocation("/member/settings")}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <Shield className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" />
                <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Bank Details</h3>
              <p className="text-white/60 text-sm">Manage payment methods</p>
            </CardContent>
          </Card>
        </div>

        {/* Request Payout Modal */}
        <Modal open={showRequestModal} onOpenChange={setShowRequestModal}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-yellow-400" />
                Request Payout
              </ModalTitle>
              <ModalDescription>
                Withdraw your available earnings
              </ModalDescription>
            </ModalHeader>
            
            <ModalBody>
              {/* Available Balance Display */}
              <ModalCard color="green" className="mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Available Balance</span>
                  <span className="text-3xl font-bold text-white">
                    ${availableBalance.available.toLocaleString()}
                  </span>
                </div>
              </ModalCard>

              {/* Payout Type */}
              <div>
                <label className="text-sm text-white/80 mb-2 block">Payout Type</label>
                <Select value={requestType} onValueChange={setRequestType}>
                  <SelectTrigger className="glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="salary">Monthly Salary</SelectItem>
                    <SelectItem value="bonus">Performance Bonus</SelectItem>
                    <SelectItem value="tournament">Tournament Prize</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Amount */}
              <div>
                <label className="text-sm text-white/80 mb-2 block">Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10 glass text-xl font-bold"
                    max={availableBalance.available}
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-white/40 text-sm">Min: $10</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setAmount(availableBalance.available.toString())}
                    className="text-red-400 hover:text-red-300"
                  >
                    Max Amount
                  </Button>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="text-sm text-white/80 mb-2 block">Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={paymentMethod === 'bank' ? 'default' : 'outline'}
                    className={paymentMethod === 'bank' ? 'bg-red-500 hover:bg-red-600' : 'glass'}
                    onClick={() => setPaymentMethod('bank')}
                  >
                    <Building className="w-4 h-4 mr-2" />
                    Bank
                  </Button>
                  <Button
                    variant={paymentMethod === 'wallet' ? 'default' : 'outline'}
                    className={paymentMethod === 'wallet' ? 'bg-red-500 hover:bg-red-600' : 'glass'}
                    onClick={() => setPaymentMethod('wallet')}
                  >
                    <Wallet className="w-4 h-4 mr-2" />
                    Wallet
                  </Button>
                  <Button
                    variant={paymentMethod === 'card' ? 'default' : 'outline'}
                    className={paymentMethod === 'card' ? 'bg-red-500 hover:bg-red-600' : 'glass'}
                    onClick={() => setPaymentMethod('card')}
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Card
                  </Button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-sm text-white/80 mb-2 block">Notes (Optional)</label>
                <Textarea
                  placeholder="Add any notes for this payout request..."
                  className="glass min-h-[80px]"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              {/* Processing Time */}
              <ModalCard color="blue">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-blue-400" />
                  <p className="text-white text-sm">
                    {paymentMethod === 'bank' ? 'Processing time: 1-2 business days' :
                     paymentMethod === 'wallet' ? 'Instant processing (< 2 hours)' :
                     'Processing time: 2-4 hours'}
                  </p>
                </div>
              </ModalCard>
            </ModalBody>

            <ModalFooter>
              <Button
                variant="outline"
                className="glass"
                onClick={() => setShowRequestModal(false)}
              >
                Cancel
              </Button>
              <Button
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                onClick={handleRequestPayout}
                disabled={!amount || parseFloat(amount) < 10 || parseFloat(amount) > availableBalance.available}
              >
                <Send className="w-4 h-4 mr-2" />
                Request Payout
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Payout Details Modal */}
        <Modal open={showDetailsModal} onOpenChange={setShowDetailsModal}>
          <ModalContent size="lg">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2">
                <Receipt className="w-6 h-6 text-blue-400" />
                Payout Details
              </ModalTitle>
              <ModalDescription>
                View complete payout request information
              </ModalDescription>
            </ModalHeader>
            
            {selectedRequest && (
              <ModalBody>
                <ModalCard color="blue" className="mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{selectedRequest.type}</h3>
                      <p className="text-gray-400 text-sm mt-1">{selectedRequest.description}</p>
                    </div>
                    <Badge className={getStatusColor(selectedRequest.status) + ' px-3 py-1'}>
                      {selectedRequest.status}
                    </Badge>
                  </div>
                </ModalCard>

                {/* Payment Details */}
                <div className="space-y-4">
                  <ModalInfoRow 
                    label="Amount" 
                    value={
                      <span className="text-2xl font-bold text-white">
                        ${selectedRequest.amount.toLocaleString()}
                      </span>
                    } 
                  />
                  
                  <ModalDivider />
                  
                  <ModalInfoRow 
                    label="Request ID" 
                    value={
                      <div className="flex items-center gap-2">
                        <span className="text-white font-mono">{selectedRequest.id}</span>
                        <Button variant="ghost" size="sm" className="h-auto p-1">
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    } 
                  />
                  
                  <ModalInfoRow 
                    label="Request Date" 
                    value={selectedRequest.requestDate} 
                  />
                  
                  <ModalInfoRow 
                    label="Payment Method" 
                    value={
                      <div className="flex items-center gap-2">
                        {(() => {
                          const Icon = getMethodIcon(selectedRequest.method);
                          return <Icon className="w-4 h-4 text-white/60" />;
                        })()}
                        <span className="text-white capitalize">{selectedRequest.method}</span>
                      </div>
                    }
                  />
                  
                  {selectedRequest.status === 'completed' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-white/60">Completed Date</span>
                        <span className="text-white">{selectedRequest.completedDate}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-white/60">Transaction ID</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-mono">{selectedRequest.transactionId}</span>
                          <Button variant="ghost" size="sm" className="h-auto p-1">
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {selectedRequest.status === 'pending' && (
                    <div className="flex items-center justify-between">
                      <span className="text-white/60">Estimated Arrival</span>
                      <span className="text-white">{selectedRequest.estimatedArrival}</span>
                    </div>
                  )}
                </div>

              </ModalBody>
            )}
            {selectedRequest && (
              <ModalFooter>
                {selectedRequest.status === 'completed' ? (
                  <>
                    <Button variant="outline" className="glass">
                      <Download className="w-4 h-4 mr-2" />
                      Download Receipt
                    </Button>
                    <Button variant="outline" className="glass">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Transaction
                    </Button>
                  </>
                ) : (
                  <Button 
                    variant="outline" 
                    className="glass"
                    onClick={() => setShowDetailsModal(false)}
                  >
                    Close
                  </Button>
                )}
              </ModalFooter>
            )}
          </ModalContent>
        </Modal>
      </div>
    </MemberLayout>
  );
}