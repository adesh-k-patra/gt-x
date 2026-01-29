import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PaymentDetailsModalDark from "@/components/modals/payment-details-modal-dark";
import PaymentReceiptModal from "@/components/modals/payment-receipt-modal";
import { 
  DollarSign, 
  Calendar, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  TrendingUp,
  TrendingDown,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  FileText
} from "lucide-react";

interface Payment {
  id: number;
  transactionId: string;
  type: "salary" | "bonus" | "invoice" | "reimbursement" | "commission";
  description: string;
  amount: number;
  status: "completed" | "pending" | "processing" | "failed";
  date: string;
  paymentMethod: string;
  category: string;
  taxDeducted?: number;
  processingFee?: number;
  netAmount?: number;
  recipientName?: string;
  recipientEmail?: string;
  notes?: string;
}

export default function MemberPayments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateRange, setDateRange] = useState("all");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  const payments: Payment[] = [
    {
      id: 1,
      transactionId: "TXN-2024-001",
      type: "salary",
      description: "Monthly Salary - June 2024",
      amount: 3200.00,
      status: "completed",
      date: "2024-06-30",
      paymentMethod: "Bank Transfer",
      category: "Regular Pay",
      taxDeducted: 480.00,
      netAmount: 2720.00,
      recipientName: "John Doe",
      recipientEmail: "john.doe@gtpay.com",
      notes: "Regular monthly salary payment"
    },
    {
      id: 2,
      transactionId: "TXN-2024-002",
      type: "bonus",
      description: "Tournament Performance Bonus - VCT Regional",
      amount: 1200.00,
      status: "completed",
      date: "2024-06-28",
      paymentMethod: "Bank Transfer",
      category: "Performance",
      taxDeducted: 180.00,
      netAmount: 1020.00,
      notes: "First place finish bonus"
    },
    {
      id: 3,
      transactionId: "TXN-2024-003",
      type: "invoice",
      description: "Coaching Sessions Payment",
      amount: 800.00,
      status: "pending",
      date: "2024-07-01",
      paymentMethod: "Bank Transfer",
      category: "Coaching"
    },
    {
      id: 4,
      transactionId: "TXN-2024-004",
      type: "reimbursement",
      description: "Equipment Purchase Reimbursement",
      amount: 450.00,
      status: "processing",
      date: "2024-06-25",
      paymentMethod: "Bank Transfer",
      category: "Equipment",
      notes: "Gaming peripherals purchase"
    },
    {
      id: 5,
      transactionId: "TXN-2024-005",
      type: "commission",
      description: "Streaming Revenue Share - June",
      amount: 650.00,
      status: "completed",
      date: "2024-06-20",
      paymentMethod: "PayPal",
      category: "Content",
      processingFee: 20.00,
      netAmount: 630.00
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-gray-500 text-white";
      case "processing":
        return "bg-[#1e3a5f] text-white";
      case "failed":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "processing":
        return <CreditCard className="w-4 h-4" />;
      case "failed":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <DollarSign className="w-4 h-4" />;
    }
  };

  const getTypeInfo = (type: string) => {
    switch (type) {
      case "salary":
        return { label: "Salary", color: "text-[#4ade80]", bg: "bg-[#4ade80]/20" };
      case "bonus":
        return { label: "Bonus", color: "text-[#60a5fa]", bg: "bg-[#60a5fa]/20" };
      case "invoice":
        return { label: "Invoice", color: "text-[#c084fc]", bg: "bg-[#c084fc]/20" };
      case "reimbursement":
        return { label: "Reimbursement", color: "text-[#fbbf24]", bg: "bg-[#fbbf24]/20" };
      case "commission":
        return { label: "Commission", color: "text-[#f87171]", bg: "bg-[#f87171]/20" };
      default:
        return { label: type, color: "text-gray-400", bg: "bg-gray-700" };
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter;
    const matchesType = typeFilter === "all" || payment.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    totalReceived: payments.filter(p => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    pendingAmount: payments.filter(p => p.status === "pending").reduce((sum, p) => sum + p.amount, 0),
    thisMonth: payments.filter(p => {
      const paymentDate = new Date(p.date);
      const now = new Date();
      return paymentDate.getMonth() === now.getMonth() && paymentDate.getFullYear() === now.getFullYear();
    }).reduce((sum, p) => sum + p.amount, 0),
    totalTax: payments.filter(p => p.taxDeducted).reduce((sum, p) => sum + (p.taxDeducted || 0), 0)
  };

  const handleViewReceipt = (payment: Payment) => {
    const receipt = {
      id: payment.id.toString(),
      transactionId: payment.transactionId,
      date: payment.date,
      amount: payment.amount,
      tax: payment.taxDeducted || 0,
      fees: payment.processingFee || 0,
      netAmount: payment.netAmount || (payment.amount - (payment.taxDeducted || 0) - (payment.processingFee || 0)),
      recipientName: payment.recipientName || "Member",
      recipientEmail: payment.recipientEmail || "member@gtpay.com",
      paymentMethod: payment.paymentMethod,
      status: payment.status as any,
      description: payment.description,
      category: payment.category,
      companyDetails: {
        name: "GT Pay Now",
        address: "1234 Gaming Boulevard, Los Angeles, CA 90001",
        taxId: "TAX-ID-123456",
        email: "finance@gtpay.com",
        phone: "+1 (555) 123-4567"
      }
    };
    setReceiptData(receipt);
    setShowReceipt(true);
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header - Dark Theme */}
        <div className="bg-gray-900 p-8 border border-gray-800">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Payment History</h1>
              <p className="text-gray-400 mt-2">Track all your payments, bonuses, and reimbursements</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-gray-800 text-gray-300 font-semibold hover:bg-gray-700 border border-gray-700 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </button>
              <button className="px-4 py-2 bg-[#1e3a5f] text-white font-semibold hover:bg-[#2d4a6f] transition-colors flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Tax Summary
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards - Dark Theme */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Received</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.totalReceived.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="w-4 h-4 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">+12% from last month</span>
                </div>
              </div>
              <div className="p-3 bg-green-500/20">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Pending</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.pendingAmount.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-500">2 payments</span>
                </div>
              </div>
              <div className="p-3 bg-gray-700">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">This Month</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.thisMonth.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="w-4 h-4 text-[#60a5fa]" />
                  <span className="text-sm text-[#60a5fa] font-medium">On track</span>
                </div>
              </div>
              <div className="p-3 bg-[#1e3a5f]/30">
                <Calendar className="w-8 h-8 text-[#60a5fa]" />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Tax Deducted</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.totalTax.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowDownRight className="w-4 h-4 text-red-400" />
                  <span className="text-sm text-red-400 font-medium">15% effective rate</span>
                </div>
              </div>
              <div className="p-3 bg-red-500/20">
                <TrendingDown className="w-8 h-8 text-red-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters - Dark Theme */}
        <div className="bg-gray-900 p-6 border border-gray-800">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search payments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                <option value="all">All Types</option>
                <option value="salary">Salary</option>
                <option value="bonus">Bonus</option>
                <option value="invoice">Invoice</option>
                <option value="reimbursement">Reimbursement</option>
                <option value="commission">Commission</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                <option value="all">All Time</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payments List - Dark Theme */}
        <div className="bg-gray-900 border border-gray-800">
          <div className="divide-y divide-gray-800">
            {filteredPayments.map((payment) => {
              const typeInfo = getTypeInfo(payment.type);
              return (
                <div key={payment.id} className="p-6 hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-white">{payment.description}</h3>
                        <span className={`px-3 py-1 ${typeInfo.bg} ${typeInfo.color} text-sm font-medium`}>
                          {typeInfo.label}
                        </span>
                        <span className={`px-3 py-1 ${getStatusBadge(payment.status)} text-sm font-medium flex items-center gap-1`}>
                          {getStatusIcon(payment.status)}
                          <span className="capitalize">{payment.status}</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-400">
                        <span className="font-mono">{payment.transactionId}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(payment.date).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric',
                            year: 'numeric' 
                          })}
                        </span>
                        <span>{payment.paymentMethod}</span>
                        <span>{payment.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">${payment.amount.toLocaleString()}</p>
                        {payment.taxDeducted && (
                          <p className="text-sm text-red-400">-${payment.taxDeducted.toFixed(2)} tax</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedPayment(payment)}
                          className="p-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors group"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5 text-gray-400 group-hover:text-white" />
                        </button>
                        {payment.status === "completed" && (
                          <button
                            onClick={() => handleViewReceipt(payment)}
                            className="p-2 bg-[#1e3a5f] hover:bg-[#2d4a6f] transition-colors group"
                            title="View Receipt"
                          >
                            <FileText className="w-5 h-5 text-white" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Details Modal */}
        {selectedPayment && (
          <PaymentDetailsModalDark
            payment={selectedPayment}
            onClose={() => setSelectedPayment(null)}
          />
        )}

        {/* Payment Receipt Modal */}
        {showReceipt && receiptData && (
          <PaymentReceiptModal
            receipt={receiptData}
            onClose={() => {
              setShowReceipt(false);
              setReceiptData(null);
            }}
          />
        )}
      </div>
    </MemberLayout>
  );
}