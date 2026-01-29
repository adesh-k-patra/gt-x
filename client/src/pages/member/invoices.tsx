import { useState } from "react";
import MemberLayout from "@/components/layouts/member-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SmartDialog as Dialog,
  SmartDialogContent as DialogContent,
  SmartDialogDescription as DialogDescription,
  SmartDialogHeader as DialogHeader,
  SmartDialogTitle as DialogTitle,
  SmartDialogFooter as DialogFooter,
  SmartDialogBody as DialogBody,
} from "@/components/ui/smart-dialog";
import { useToastNotification, toastPresets } from "@/hooks/use-toast-notification";
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Calendar,
  DollarSign,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Send,
  TrendingUp,
  MoreVertical,
  Printer,
  ArrowUpRight,
  Receipt
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

interface Invoice {
  id: number;
  invoiceNumber: string;
  title: string;
  description: string;
  amount: number;
  status: "draft" | "pending" | "approved" | "paid" | "rejected";
  dueDate: string;
  createdDate: string;
  category: string;
  client: string;
  paymentTerms: string;
  items: Array<{
    description: string;
    quantity: number;
    rate: number;
    amount: number;
  }>;
}

export default function MemberInvoices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const { showToast } = useToastNotification();

  // Example handlers that trigger toast notifications
  const handleSendInvoice = (invoice: Invoice) => {
    // Show success toast
    showToast({
      title: 'Invoice Sent',
      description: `Invoice ${invoice.invoiceNumber} has been sent to ${invoice.client}`,
      type: 'success',
      metadata: {
        badge: 'Sent'
      }
    });
  };

  const handleApproveInvoice = (invoice: Invoice) => {
    // Show payment approved toast
    showToast(toastPresets.invoiceApproved(`$${invoice.amount.toFixed(2)}`, invoice.invoiceNumber));
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    // Show info toast
    showToast({
      title: 'Downloading Invoice',
      description: `Preparing ${invoice.invoiceNumber} for download...`,
      type: 'info',
      duration: 3000
    });
  };

  const stats = [
    {
      title: "Total Invoiced",
      value: "$24,850",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      bgColor: "bg-green-500/10",
      iconColor: "text-green-400"
    },
    {
      title: "Pending Payment",
      value: "$5,600",
      change: "3 invoices",
      trend: "neutral",
      icon: Clock,
      bgColor: "bg-yellow-500/10",
      iconColor: "text-yellow-400"
    },
    {
      title: "Paid This Month",
      value: "$8,200",
      change: "+24.3%",
      trend: "up",
      icon: CheckCircle,
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-400"
    },
    {
      title: "Average Invoice",
      value: "$1,642",
      change: "+8.7%",
      trend: "up",
      icon: TrendingUp,
      bgColor: "bg-purple-500/10",
      iconColor: "text-purple-400"
    }
  ];

  const invoiceStatusData = [
    { name: 'Paid', value: 12, color: '#10B981' },
    { name: 'Pending', value: 3, color: '#F59E0B' },
    { name: 'Draft', value: 2, color: '#6B7280' },
    { name: 'Approved', value: 1, color: '#3B82F6' }
  ];

  const monthlyData = [
    { month: 'Aug', amount: 6500 },
    { month: 'Sep', amount: 7200 },
    { month: 'Oct', amount: 5800 },
    { month: 'Nov', amount: 8200 },
    { month: 'Dec', amount: 9500 },
    { month: 'Jan', amount: 8200 }
  ];

  const invoices: Invoice[] = [
    {
      id: 1,
      invoiceNumber: "INV-2025-001",
      title: "January Streaming Services",
      description: "Content creation and streaming for January 2025",
      amount: 3200.00,
      status: "paid",
      dueDate: "2025-01-31",
      createdDate: "2025-01-05",
      category: "Streaming",
      client: "Team Phoenix Gaming",
      paymentTerms: "Net 30",
      items: [
        { description: "Twitch Streaming (80 hours)", quantity: 80, rate: 35, amount: 2800 },
        { description: "YouTube Content Creation", quantity: 4, rate: 100, amount: 400 }
      ]
    },
    {
      id: 2,
      invoiceNumber: "INV-2025-002",
      title: "Tournament Performance Bonus",
      description: "Performance bonus for Winter Championship",
      amount: 1500.00,
      status: "pending",
      dueDate: "2025-02-15",
      createdDate: "2025-01-20",
      category: "Tournament",
      client: "ESports League",
      paymentTerms: "Due on receipt",
      items: [
        { description: "Top 3 Finish Bonus", quantity: 1, rate: 1000, amount: 1000 },
        { description: "MVP Performance Bonus", quantity: 1, rate: 500, amount: 500 }
      ]
    },
    {
      id: 3,
      invoiceNumber: "INV-2025-003",
      title: "Coaching Sessions - January",
      description: "Junior team coaching sessions",
      amount: 800.00,
      status: "draft",
      dueDate: "2025-02-28",
      createdDate: "2025-01-25",
      category: "Coaching",
      client: "Phoenix Academy",
      paymentTerms: "Net 15",
      items: [
        { description: "Individual Coaching (8 sessions)", quantity: 8, rate: 75, amount: 600 },
        { description: "Team Strategy Workshop", quantity: 2, rate: 100, amount: 200 }
      ]
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      paid: "bg-green-500/20 text-green-400 border-green-500/30",
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      approved: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      draft: "bg-gray-500/20 text-gray-400 border-gray-500/30",
      rejected: "bg-red-500/20 text-red-400 border-red-500/30"
    };

    const statusIcons = {
      paid: CheckCircle,
      pending: Clock,
      approved: CheckCircle,
      draft: FileText,
      rejected: XCircle
    };

    const Icon = statusIcons[status as keyof typeof statusIcons];

    return (
      <Badge className={statusStyles[status as keyof typeof statusStyles]}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <MemberLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Invoices</h1>
            <p className="text-white/70">Create and manage your invoices</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="glass border border-white/10 hover:border-red-500/50 hover:shadow-glow">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="btn-primary hover:shadow-glow" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Invoice
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.title} className="glass-card p-6 border border-white/10 hover:border-red-500/30 transition-all duration-300 hover:shadow-glow hover:transform hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                {stat.trend === "up" && <ArrowUpRight className="w-4 h-4 text-green-400" />}
              </div>
              <p className="text-white/60 text-sm font-medium mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className={`text-sm ${stat.trend === "up" ? "text-green-400" : "text-white/50"}`}>
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Invoice Status Chart */}
          <div className="glass-card p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
              <div className="p-2 glass-card bg-blue-500/10">
                <Receipt className="w-5 h-5 text-blue-400" />
              </div>
              Invoice Status Overview
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={invoiceStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {invoiceStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Trend */}
          <div className="glass-card p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-3">
              <div className="p-2 glass-card bg-purple-500/10">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              Monthly Invoice Trend
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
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
                  <Line 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#DC2626" 
                    strokeWidth={2}
                    dot={{ fill: '#DC2626', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card p-6 border border-white/10">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              <Input
                placeholder="Search invoices..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-glass pl-10"
              />
            </div>
            <div className="flex items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-glass px-4"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="draft">Draft</option>
                <option value="approved">Approved</option>
              </select>
              <Button variant="outline" className="glass border border-white/10">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Invoices Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="glass-card p-6 border border-white/10 hover:border-red-500/30 transition-all duration-300 hover:shadow-glow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold text-lg">{invoice.title}</h3>
                  <p className="text-white/60 text-sm">{invoice.invoiceNumber}</p>
                </div>
                {getStatusBadge(invoice.status)}
              </div>

              <p className="text-white/70 text-sm mb-4">{invoice.description}</p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Client</span>
                  <span className="text-white text-sm font-medium">{invoice.client}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Amount</span>
                  <span className="text-white text-lg font-bold">${invoice.amount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/60 text-sm">Due Date</span>
                  <span className="text-white text-sm">{new Date(invoice.dueDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-white/10">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 glass border border-white/10 hover:border-red-500/50"
                  onClick={() => setSelectedInvoice(invoice)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="glass border border-white/10"
                  onClick={() => handleDownloadInvoice(invoice)}
                >
                  <Download className="w-4 h-4" />
                </Button>
                {invoice.status === "draft" && (
                  <Button
                    size="sm"
                    className="btn-primary"
                    onClick={() => handleSendInvoice(invoice)}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Invoice Details Modal */}
        <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <Receipt className="w-5 h-5 text-blue-400 mr-3" />
                Invoice Details
              </DialogTitle>
              <DialogDescription>
                {selectedInvoice?.invoiceNumber} • {selectedInvoice?.status && getStatusBadge(selectedInvoice.status)}
              </DialogDescription>
            </DialogHeader>
            {selectedInvoice && (
              <DialogBody>
                <div className="space-y-6">
                {/* Invoice Header */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-white/60 text-sm">Bill To</p>
                    <div className="glass-card p-4 border border-white/10">
                      <p className="text-white font-medium">{selectedInvoice.client}</p>
                      <p className="text-white/70 text-sm">1234 Gaming Street</p>
                      <p className="text-white/70 text-sm">Los Angeles, CA 90001</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-white/60 text-sm">Invoice Details</p>
                    <div className="glass-card p-4 border border-white/10 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-white/70 text-sm">Created:</span>
                        <span className="text-white text-sm">{new Date(selectedInvoice.createdDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70 text-sm">Due:</span>
                        <span className="text-white text-sm">{new Date(selectedInvoice.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/70 text-sm">Terms:</span>
                        <span className="text-white text-sm">{selectedInvoice.paymentTerms}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Line Items */}
                <div className="glass-card border border-white/10 overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left p-4 text-white/60 font-medium">Description</th>
                        <th className="text-right p-4 text-white/60 font-medium">Qty</th>
                        <th className="text-right p-4 text-white/60 font-medium">Rate</th>
                        <th className="text-right p-4 text-white/60 font-medium">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInvoice.items.map((item, index) => (
                        <tr key={index} className="border-b border-white/5">
                          <td className="p-4 text-white">{item.description}</td>
                          <td className="p-4 text-white text-right">{item.quantity}</td>
                          <td className="p-4 text-white text-right">${item.rate}</td>
                          <td className="p-4 text-white text-right font-medium">${item.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td colSpan={3} className="p-4 text-right text-white font-medium">Total</td>
                        <td className="p-4 text-right text-white font-bold text-lg">
                          ${selectedInvoice.amount.toFixed(2)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button className="btn-primary">
                    <Printer className="w-4 h-4 mr-2" />
                    Print Invoice
                  </Button>
                  <Button variant="outline" className="glass border border-white/10">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                  {selectedInvoice.status === "draft" && (
                    <Button variant="outline" className="glass border border-white/10">
                      <Send className="w-4 h-4 mr-2" />
                      Send to Client
                    </Button>
                  )}
                </div>
                </div>
              </DialogBody>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MemberLayout>
  );
}