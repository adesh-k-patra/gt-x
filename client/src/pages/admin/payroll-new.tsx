import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Calendar, 
  Search, 
  Filter, 
  Download, 
  Eye,
  Users,
  Building,
  Clock,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  CreditCard,
  FileText,
  ChevronRight,
  Briefcase,
  Shield,
  AlertTriangle
} from "lucide-react";

interface PayrollItem {
  id: number;
  type: "member" | "sponsor" | "contract" | "vendor";
  recipientName: string;
  recipientType: string;
  description: string;
  amount: number;
  dueDate: string;
  status: "pending" | "scheduled" | "processing" | "overdue" | "completed";
  category: string;
  priority: "high" | "medium" | "low";
  contractId?: string;
  sponsorshipId?: string;
  taxAmount?: number;
  paymentMethod: string;
}

export default function AdminPayrollNew() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollItem | null>(null);

  const upcomingPayrolls: PayrollItem[] = [
    // Member Payments
    {
      id: 1,
      type: "member",
      recipientName: "Alex Chen",
      recipientType: "Pro Player",
      description: "Monthly Salary - July 2024",
      amount: 5500,
      dueDate: "2024-07-01",
      status: "overdue",
      category: "Salary",
      priority: "high",
      taxAmount: 825,
      paymentMethod: "Bank Transfer"
    },
    {
      id: 2,
      type: "member",
      recipientName: "Sarah Johnson",
      recipientType: "Content Creator",
      description: "Q2 Performance Bonus",
      amount: 2500,
      dueDate: "2024-07-05",
      status: "pending",
      category: "Bonus",
      priority: "medium",
      taxAmount: 375,
      paymentMethod: "Bank Transfer"
    },
    {
      id: 3,
      type: "member",
      recipientName: "Team Valorant",
      recipientType: "Team",
      description: "Tournament Prize Pool Distribution",
      amount: 15000,
      dueDate: "2024-07-10",
      status: "scheduled",
      category: "Prize Money",
      priority: "high",
      paymentMethod: "Bank Transfer"
    },
    // Sponsor Payments
    {
      id: 4,
      type: "sponsor",
      recipientName: "Razer Inc.",
      recipientType: "Equipment Sponsor",
      description: "Q3 2024 Sponsorship Payment",
      amount: 25000,
      dueDate: "2024-07-15",
      status: "pending",
      category: "Sponsorship",
      priority: "high",
      sponsorshipId: "SPON-2024-001",
      paymentMethod: "Wire Transfer"
    },
    {
      id: 5,
      type: "sponsor",
      recipientName: "Red Bull",
      recipientType: "Title Sponsor",
      description: "Annual Sponsorship Fee - Installment 2/4",
      amount: 50000,
      dueDate: "2024-07-01",
      status: "processing",
      category: "Sponsorship",
      priority: "high",
      sponsorshipId: "SPON-2024-002",
      paymentMethod: "Wire Transfer"
    },
    // Contract Payments
    {
      id: 6,
      type: "contract",
      recipientName: "StreamLabs Media",
      recipientType: "Production Partner",
      description: "Event Production Services - June",
      amount: 12000,
      dueDate: "2024-07-08",
      status: "pending",
      category: "Services",
      priority: "medium",
      contractId: "CON-2024-015",
      paymentMethod: "Bank Transfer"
    },
    {
      id: 7,
      type: "vendor",
      recipientName: "Gaming Arena LLC",
      recipientType: "Venue Provider",
      description: "Bootcamp Facility Rental - July",
      amount: 8000,
      dueDate: "2024-07-03",
      status: "scheduled",
      category: "Facility",
      priority: "medium",
      paymentMethod: "Check"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-gray-500 text-white";
      case "scheduled":
        return "bg-[#1e3a5f] text-white";
      case "processing":
        return "bg-[#1e3a5f] text-white";
      case "overdue":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "member":
        return <Users className="w-5 h-5" />;
      case "sponsor":
        return <Shield className="w-5 h-5" />;
      case "contract":
        return <Briefcase className="w-5 h-5" />;
      case "vendor":
        return <Building className="w-5 h-5" />;
      default:
        return <DollarSign className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-[#1e3a5f] bg-[#1e3a5f]/10";
      case "low":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const filteredPayrolls = upcomingPayrolls.filter(payroll => {
    const matchesSearch = payroll.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payroll.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || payroll.type === typeFilter;
    const matchesStatus = statusFilter === "all" || payroll.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const stats = {
    totalDue: upcomingPayrolls.reduce((sum, p) => sum + p.amount, 0),
    overdueAmount: upcomingPayrolls.filter(p => p.status === "overdue").reduce((sum, p) => sum + p.amount, 0),
    memberPayments: upcomingPayrolls.filter(p => p.type === "member").reduce((sum, p) => sum + p.amount, 0),
    sponsorPayments: upcomingPayrolls.filter(p => p.type === "sponsor").reduce((sum, p) => sum + p.amount, 0),
    overdueCount: upcomingPayrolls.filter(p => p.status === "overdue").length,
    pendingCount: upcomingPayrolls.filter(p => p.status === "pending").length
  };

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-8 p-4 md:p-0">
        {/* Header - Dark Theme */}
        <div className="bg-gray-900 p-4 md:p-8 border border-gray-800">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Payroll Management</h1>
              <p className="text-sm md:text-base text-gray-400 mt-2">Manage all upcoming payments to members, sponsors, and vendors</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-3 md:px-4 py-2 bg-gray-800 text-gray-300 font-semibold hover:bg-gray-700 border border-gray-700 transition-colors flex items-center gap-2 text-sm md:text-base">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span> Report
              </button>
              <button className="px-3 md:px-4 py-2 bg-[#1e3a5f] text-white font-semibold hover:bg-[#2d4a6f] transition-colors flex items-center gap-2 text-sm md:text-base">
                <CreditCard className="w-4 h-4" />
                <span className="hidden sm:inline">Process</span> Batch
              </button>
            </div>
          </div>
        </div>

        {/* Alert for Overdue Payments - Dark Theme */}
        {stats.overdueCount > 0 && (
          <div className="bg-red-900/20 border-2 border-red-800 p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-500/20">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-red-400">Attention Required</h3>
                <p className="text-red-300 mt-1">
                  You have {stats.overdueCount} overdue payment{stats.overdueCount > 1 ? 's' : ''} totaling ${stats.overdueAmount.toLocaleString()}.
                  Please process these payments immediately.
                </p>
              </div>
              <button className="px-4 py-2 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors">
                View Overdue
              </button>
            </div>
          </div>
        )}

        {/* Stats Cards - Dark Theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Due</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.totalDue.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">{upcomingPayrolls.length} payments</p>
              </div>
              <div className="p-3 bg-gray-700">
                <DollarSign className="w-8 h-8 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Member Payments</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.memberPayments.toLocaleString()}</p>
                <p className="text-sm text-[#60a5fa] mt-1">
                  {upcomingPayrolls.filter(p => p.type === "member").length} payments
                </p>
              </div>
              <div className="p-3 bg-[#1e3a5f]/30">
                <Users className="w-8 h-8 text-[#60a5fa]" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Sponsor Payments</p>
                <p className="text-3xl font-bold text-white mt-2">${stats.sponsorPayments.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {upcomingPayrolls.filter(p => p.type === "sponsor").length} sponsors
                </p>
              </div>
              <div className="p-3 bg-green-500/20">
                <Shield className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Overdue</p>
                <p className="text-3xl font-bold text-red-400 mt-2">${stats.overdueAmount.toLocaleString()}</p>
                <p className="text-sm text-red-400 mt-1">{stats.overdueCount} overdue</p>
              </div>
              <div className="p-3 bg-red-500/20">
                <AlertCircle className="w-8 h-8 text-red-400" />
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
                  placeholder="Search by recipient or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#1e3a5f] focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                <option value="all">All Types</option>
                <option value="member">Members</option>
                <option value="sponsor">Sponsors</option>
                <option value="contract">Contracts</option>
                <option value="vendor">Vendors</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]"
              >
                <option value="all">All Status</option>
                <option value="overdue">Overdue</option>
                <option value="pending">Pending</option>
                <option value="scheduled">Scheduled</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payroll List by Type */}
        <div className="space-y-6">
          {/* Members Section - Dark Theme */}
          {filteredPayrolls.filter(p => p.type === "member").length > 0 && (
            <div className="bg-gray-900 border border-gray-800">
              <div className="p-6 border-b border-gray-800 bg-[#1e3a5f]/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#1e3a5f]/30">
                    <Users className="w-6 h-6 text-[#60a5fa]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Member Payments</h2>
                    <p className="text-gray-400">Salaries, bonuses, and reimbursements</p>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-800">
                {filteredPayrolls.filter(p => p.type === "member").map(renderPayrollItem)}
              </div>
            </div>
          )}

          {/* Sponsors Section - Dark Theme */}
          {filteredPayrolls.filter(p => p.type === "sponsor").length > 0 && (
            <div className="bg-gray-900 border border-gray-800">
              <div className="p-6 border-b border-gray-800 bg-green-500/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20">
                    <Shield className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Sponsor Payments</h2>
                    <p className="text-gray-400">Sponsorship fees and partnership payments</p>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-800">
                {filteredPayrolls.filter(p => p.type === "sponsor").map(renderPayrollItem)}
              </div>
            </div>
          )}

          {/* Contracts & Vendors Section - Dark Theme */}
          {filteredPayrolls.filter(p => p.type === "contract" || p.type === "vendor").length > 0 && (
            <div className="bg-gray-900 border border-gray-800">
              <div className="p-6 border-b border-gray-800 bg-gray-700/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-700">
                    <Briefcase className="w-6 h-6 text-gray-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Contract & Vendor Payments</h2>
                    <p className="text-gray-400">Service contracts and vendor invoices</p>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-800">
                {filteredPayrolls.filter(p => p.type === "contract" || p.type === "vendor").map(renderPayrollItem)}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );

  function renderPayrollItem(payroll: PayrollItem) {
    return (
      <div key={payroll.id} className="p-6 hover:bg-gray-800/50 transition-colors">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-4">
            <div className={`p-2 ${
              payroll.type === "member" ? "bg-[#1e3a5f]/30" :
              payroll.type === "sponsor" ? "bg-green-500/20" :
              "bg-gray-700"
            }`}>
              <div className={
                payroll.type === "member" ? "text-[#60a5fa]" :
                payroll.type === "sponsor" ? "text-green-400" :
                "text-gray-400"
              }>
                {getTypeIcon(payroll.type)}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="text-lg font-semibold text-white">{payroll.recipientName}</h3>
                <span className="text-sm text-gray-400">• {payroll.recipientType}</span>
                <span className={`px-2 py-1 text-xs font-medium ${
                  payroll.priority === "high" ? "text-red-400 bg-red-500/20" :
                  payroll.priority === "medium" ? "text-[#60a5fa] bg-[#1e3a5f]/30" :
                  "text-gray-400 bg-gray-700"
                }`}>
                  {payroll.priority} priority
                </span>
              </div>
              <p className="text-gray-300 mb-2">{payroll.description}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Due: {new Date(payroll.dueDate).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric' 
                  })}
                </span>
                <span>{payroll.paymentMethod}</span>
                {payroll.contractId && (
                  <span className="font-mono">{payroll.contractId}</span>
                )}
                {payroll.sponsorshipId && (
                  <span className="font-mono">{payroll.sponsorshipId}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-2xl font-bold text-white">${payroll.amount.toLocaleString()}</p>
              {payroll.taxAmount && (
                <p className="text-sm text-gray-400">+${payroll.taxAmount} tax</p>
              )}
            </div>
            <span className={`px-3 py-1 ${getStatusColor(payroll.status)} text-sm font-medium`}>
              {payroll.status}
            </span>
            <button className="p-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors group">
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>
    );
  }
}