import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Plus, 
  FileText, 
  DollarSign, 
  Clock,
  Download,
  Filter,
  Search,
  MoreHorizontal,
  Eye,
  CheckCircle,
  AlertCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Paperclip,
  Calendar,
  Building,
  Tag,
  Upload,
  User,
  Mail,
  Phone,
  BarChart3,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Send,
  FileCheck,
  FileX,
  Timer,
  Receipt,
  Wallet,
  CreditCard,
  Banknote,
  Info,
  Hash,
  CalendarDays,
  ChevronRight,
  PieChart,
  LineChart,
  Sparkles,
  Trash2,
  Edit,
  Users,
  TrendingUpIcon,
  FileBarChart
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export default function InvoicesPage() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState("this-month");
  const { toast } = useToast();
  
  const [createInvoiceData, setCreateInvoiceData] = useState({
    title: "",
    description: "",
    category: "",
    dueDate: "",
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    paymentTerms: "net30",
    notes: "",
    items: [{ description: "", quantity: 1, rate: 0, amount: 0 }] as InvoiceItem[]
  });
  
  const stats = [
    {
      title: "Total Revenue",
      value: "$248,765",
      change: "+24.8%",
      icon: DollarSign,
      gradient: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-400",
      trend: "up",
      subtitle: "This Month",
      sparkline: [65, 68, 72, 78, 80, 85, 88, 92]
    },
    {
      title: "Paid Invoices", 
      value: "127",
      change: "+18",
      icon: FileCheck,
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-500/10",
      iconColor: "text-green-400",
      trend: "up",
      subtitle: "Completed",
      sparkline: [45, 48, 52, 58, 62, 68, 72, 78]
    },
    {
      title: "Outstanding",
      value: "$42,850",
      change: "-$8,200",
      icon: Timer,
      gradient: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-500/10",
      iconColor: "text-orange-400",
      trend: "down",
      subtitle: "Pending Payment",
      sparkline: [88, 82, 78, 72, 68, 62, 58, 52]
    },
    {
      title: "Overdue",
      value: "5",
      change: "+2",
      icon: AlertCircle,
      gradient: "from-red-500 to-red-600",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-400",
      trend: "up",
      subtitle: "Requires Action",
      sparkline: [12, 15, 18, 22, 25, 28, 32, 35]
    }
  ];

  const invoices = [
    {
      id: "INV-2025-001",
      title: "Sponsorship Payment - Red Bull Gaming",
      client: "Red Bull Gaming",
      category: "Sponsorship",
      amount: 25000,
      status: "paid",
      submittedDate: "2025-01-15",
      paidDate: "2025-01-20",
      dueDate: "2025-01-30",
      attachments: 3,
      description: "Q1 2025 sponsorship installment payment",
      tags: ["Sponsorship", "Q1-2025"],
      paymentMethod: "Bank Transfer"
    },
    {
      id: "INV-2025-002", 
      title: "Tournament Prize Money - Champions League",
      client: "ESL Gaming",
      category: "Tournament",
      amount: 50000,
      status: "pending",
      submittedDate: "2025-01-18",
      dueDate: "2025-02-01",
      attachments: 5,
      description: "First place prize money for Champions League Season 2",
      tags: ["Tournament", "Prize Money"],
      paymentMethod: "Wire Transfer"
    },
    {
      id: "INV-2025-003",
      title: "Content Creation Services - January",
      client: "Corsair Gaming",
      category: "Services",
      amount: 8500,
      status: "overdue",
      submittedDate: "2024-12-20",
      dueDate: "2025-01-05",
      attachments: 2,
      description: "Monthly content creation and social media management",
      tags: ["Content", "Monthly"],
      paymentMethod: "PayPal"
    },
    {
      id: "INV-2025-004",
      title: "Merchandise Sales - Q4 2024",
      client: "GT Store",
      category: "Merchandise",
      amount: 12750,
      status: "paid",
      submittedDate: "2025-01-10",
      paidDate: "2025-01-12",
      dueDate: "2025-01-25",
      attachments: 1,
      description: "Q4 2024 merchandise sales revenue share",
      tags: ["Merch", "Q4-2024"],
      paymentMethod: "Stripe"
    },
    {
      id: "INV-2025-005",
      title: "Coaching Services - Team Liquid",
      client: "Team Liquid",
      category: "Services",
      amount: 15000,
      status: "draft",
      submittedDate: "2025-01-22",
      dueDate: "2025-02-05",
      attachments: 0,
      description: "Strategic coaching sessions for upcoming tournament",
      tags: ["Coaching", "Consulting"],
      paymentMethod: "ACH Transfer"
    }
  ];

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          invoice.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          invoice.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || invoice.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return (
          <Badge className="bg-green-500/10 text-green-400 border-green-500/20 px-3 py-1">
            <CheckCircle className="w-3 h-3 mr-1" />
            Paid
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 px-3 py-1">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        );
      case "overdue":
        return (
          <Badge className="bg-red-500/10 text-red-400 border-red-500/20 px-3 py-1">
            <AlertCircle className="w-3 h-3 mr-1" />
            Overdue
          </Badge>
        );
      case "draft":
        return (
          <Badge className="bg-gray-500/10 text-gray-400 border-gray-500/20 px-3 py-1">
            <FileText className="w-3 h-3 mr-1" />
            Draft
          </Badge>
        );
      default:
        return null;
    }
  };

  const handleCreateInvoice = async () => {
    // Calculate total amount from items
    const totalAmount = createInvoiceData.items.reduce((sum, item) => sum + item.amount, 0);
    
    if (!createInvoiceData.title || !createInvoiceData.clientName || totalAmount === 0) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }
    
    try {
      await apiRequest("POST", "/api/admin/invoices", {
        ...createInvoiceData,
        amount: totalAmount,
        status: "draft"
      });
      
      toast({
        title: "Invoice Created",
        description: "Invoice has been created successfully"
      });
      
      setShowCreateInvoice(false);
      setCreateInvoiceData({
        title: "",
        description: "",
        category: "",
        dueDate: "",
        clientName: "",
        clientEmail: "",
        clientPhone: "",
        paymentTerms: "net30",
        notes: "",
        items: [{ description: "", quantity: 1, rate: 0, amount: 0 }]
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create invoice",
        variant: "destructive"
      });
    }
  };

  const handleAddItem = () => {
    setCreateInvoiceData({
      ...createInvoiceData,
      items: [...createInvoiceData.items, { description: "", quantity: 1, rate: 0, amount: 0 }]
    });
  };

  const handleUpdateItem = (index: number, field: keyof InvoiceItem, value: any) => {
    const newItems = [...createInvoiceData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Calculate amount if quantity or rate changes
    if (field === "quantity" || field === "rate") {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }
    
    setCreateInvoiceData({ ...createInvoiceData, items: newItems });
  };

  const handleRemoveItem = (index: number) => {
    const newItems = createInvoiceData.items.filter((_, i) => i !== index);
    setCreateInvoiceData({ ...createInvoiceData, items: newItems });
  };

  const handleApprove = async (invoiceId: string) => {
    try {
      await apiRequest("PATCH", `/api/admin/invoices/${invoiceId}`, {
        status: "approved"
      });
      toast({
        title: "Invoice Approved",
        description: "Invoice has been approved successfully"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve invoice",
        variant: "destructive"
      });
    }
  };

  const handleReject = async (invoiceId: string) => {
    try {
      await apiRequest("PATCH", `/api/admin/invoices/${invoiceId}`, {
        status: "rejected"
      });
      toast({
        title: "Invoice Rejected",
        description: "Invoice has been rejected"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject invoice",
        variant: "destructive"
      });
    }
  };

  const totalInvoicesAmount = createInvoiceData.items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-800">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Receipt className="w-10 h-10 text-blue-400" />
                Invoice Management
              </h1>
              <p className="text-gray-400 text-lg">Manage and track all invoices efficiently</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                <SelectTrigger className="w-40 bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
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
                className="bg-white/5 hover:bg-white/10 text-white border-white/10"
              >
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => setShowCreateInvoice(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Invoice
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn("p-3 rounded-xl", stat.bgColor)}>
                    <stat.icon className={cn("w-6 h-6", stat.iconColor)} />
                  </div>
                  <Badge 
                    variant="outline" 
                    className={cn(
                      "border-transparent px-2 py-1",
                      stat.trend === "up" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                    )}
                  >
                    {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-gray-400 text-sm font-medium">{stat.title}</h3>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-1">{stat.subtitle}</p>
                
                {/* Mini Sparkline */}
                <div className="mt-4 flex items-end gap-1 h-8">
                  {stat.sparkline.map((value, i) => (
                    <div 
                      key={i}
                      className={cn("flex-1 bg-gradient-to-t rounded-sm", stat.gradient)}
                      style={{ height: `${value}%` }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40 bg-gray-900 border-gray-800 text-white">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="bg-gray-900 border-gray-800 text-white hover:bg-gray-800">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search invoices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full md:w-80 bg-gray-900 border-gray-800 text-white placeholder-gray-500"
            />
          </div>
        </div>

        {/* Invoices List */}
        <div className="space-y-4">
          {filteredInvoices.map((invoice) => (
            <Card 
              key={invoice.id}
              className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedInvoice(invoice)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-lg font-semibold text-white">{invoice.id}</h3>
                      {getStatusBadge(invoice.status)}
                      <Badge variant="outline" className="border-gray-700 text-gray-400">
                        {invoice.category}
                      </Badge>
                    </div>
                    <h4 className="text-white font-medium mb-1">{invoice.title}</h4>
                    <p className="text-gray-500 text-sm mb-3">{invoice.description}</p>
                    
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Building className="w-4 h-4" />
                        <span>{invoice.client}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Paperclip className="w-4 h-4" />
                        <span>{invoice.attachments} files</span>
                      </div>
                      {invoice.paymentMethod && (
                        <div className="flex items-center gap-2 text-gray-400">
                          <CreditCard className="w-4 h-4" />
                          <span>{invoice.paymentMethod}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white">${invoice.amount.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-4">
                      {invoice.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleApprove(invoice.id);
                            }}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            className="bg-red-600 hover:bg-red-700 text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleReject(invoice.id);
                            }}
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                        </>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-gray-400 hover:text-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Invoice Modal */}
        <Modal open={showCreateInvoice} onOpenChange={setShowCreateInvoice}>
          <ModalContent size="2xl">
            <ModalHeader>
              <ModalTitle className="flex items-center gap-2 text-2xl">
                <FileText className="w-7 h-7 text-blue-400" />
                Create New Invoice
              </ModalTitle>
              <ModalDescription>
                Fill in the details to create a new invoice
              </ModalDescription>
            </ModalHeader>
            
            <ModalBody className="space-y-6 max-h-[70vh] overflow-y-auto">
              {/* Basic Information */}
              <ModalCard>
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-400" />
                  Basic Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-400">Invoice Title *</Label>
                    <Input
                      value={createInvoiceData.title}
                      onChange={(e) => setCreateInvoiceData({...createInvoiceData, title: e.target.value})}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="e.g., Monthly Sponsorship Payment"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-400">Category</Label>
                    <Select 
                      value={createInvoiceData.category} 
                      onValueChange={(value) => setCreateInvoiceData({...createInvoiceData, category: value})}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sponsorship">Sponsorship</SelectItem>
                        <SelectItem value="tournament">Tournament</SelectItem>
                        <SelectItem value="services">Services</SelectItem>
                        <SelectItem value="merchandise">Merchandise</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-4">
                  <Label className="text-gray-400">Description</Label>
                  <Textarea
                    value={createInvoiceData.description}
                    onChange={(e) => setCreateInvoiceData({...createInvoiceData, description: e.target.value})}
                    className="bg-gray-800 border-gray-700 text-white"
                    rows={3}
                    placeholder="Provide a detailed description of the invoice"
                  />
                </div>
              </ModalCard>

              {/* Client Information */}
              <ModalCard>
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-400" />
                  Client Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-400">Client Name *</Label>
                    <Input
                      value={createInvoiceData.clientName}
                      onChange={(e) => setCreateInvoiceData({...createInvoiceData, clientName: e.target.value})}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="Company or individual name"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-400">Email</Label>
                    <Input
                      type="email"
                      value={createInvoiceData.clientEmail}
                      onChange={(e) => setCreateInvoiceData({...createInvoiceData, clientEmail: e.target.value})}
                      className="bg-gray-800 border-gray-700 text-white"
                      placeholder="client@example.com"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <Label className="text-gray-400">Phone</Label>
                  <Input
                    value={createInvoiceData.clientPhone}
                    onChange={(e) => setCreateInvoiceData({...createInvoiceData, clientPhone: e.target.value})}
                    className="bg-gray-800 border-gray-700 text-white"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </ModalCard>

              {/* Invoice Items */}
              <ModalCard>
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-blue-400" />
                  Invoice Items
                </h3>
                <div className="space-y-3">
                  {createInvoiceData.items.map((item, index) => (
                    <div key={index} className="grid grid-cols-12 gap-3 items-end">
                      <div className="col-span-5">
                        <Label className="text-gray-400 text-sm">Description</Label>
                        <Input
                          value={item.description}
                          onChange={(e) => handleUpdateItem(index, 'description', e.target.value)}
                          className="bg-gray-800 border-gray-700 text-white"
                          placeholder="Item description"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-gray-400 text-sm">Quantity</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => handleUpdateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                          className="bg-gray-800 border-gray-700 text-white"
                          min="1"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-gray-400 text-sm">Rate</Label>
                        <Input
                          type="number"
                          value={item.rate}
                          onChange={(e) => handleUpdateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                          className="bg-gray-800 border-gray-700 text-white"
                          placeholder="0.00"
                        />
                      </div>
                      <div className="col-span-2">
                        <Label className="text-gray-400 text-sm">Amount</Label>
                        <Input
                          value={`$${item.amount.toFixed(2)}`}
                          className="bg-gray-700 border-gray-600 text-gray-300"
                          disabled
                        />
                      </div>
                      <div className="col-span-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                          onClick={() => handleRemoveItem(index)}
                          disabled={createInvoiceData.items.length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    className="w-full border-dashed border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
                    onClick={handleAddItem}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Item
                  </Button>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Total Amount:</span>
                    <span className="text-2xl font-bold text-white">
                      ${totalInvoicesAmount.toFixed(2)}
                    </span>
                  </div>
                </div>
              </ModalCard>

              {/* Payment Terms */}
              <ModalCard>
                <h3 className="text-white font-medium mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-blue-400" />
                  Payment Terms
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-gray-400">Due Date</Label>
                    <Input
                      type="date"
                      value={createInvoiceData.dueDate}
                      onChange={(e) => setCreateInvoiceData({...createInvoiceData, dueDate: e.target.value})}
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label className="text-gray-400">Payment Terms</Label>
                    <Select 
                      value={createInvoiceData.paymentTerms} 
                      onValueChange={(value) => setCreateInvoiceData({...createInvoiceData, paymentTerms: value})}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Due on Receipt</SelectItem>
                        <SelectItem value="net15">Net 15</SelectItem>
                        <SelectItem value="net30">Net 30</SelectItem>
                        <SelectItem value="net45">Net 45</SelectItem>
                        <SelectItem value="net60">Net 60</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-4">
                  <Label className="text-gray-400">Additional Notes</Label>
                  <Textarea
                    value={createInvoiceData.notes}
                    onChange={(e) => setCreateInvoiceData({...createInvoiceData, notes: e.target.value})}
                    className="bg-gray-800 border-gray-700 text-white"
                    rows={3}
                    placeholder="Any additional notes or payment instructions"
                  />
                </div>
              </ModalCard>
            </ModalBody>
            
            <ModalFooter>
              <Button
                variant="outline"
                onClick={() => setShowCreateInvoice(false)}
                className="border-gray-700 text-gray-400 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateInvoice}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <FileText className="w-4 h-4 mr-2" />
                Create Invoice
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Invoice Details Modal */}
        {selectedInvoice && (
          <Modal open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
            <ModalContent size="xl">
              <ModalHeader>
                <ModalTitle className="flex items-center gap-2 text-2xl">
                  <FileText className="w-7 h-7 text-blue-400" />
                  Invoice Details
                </ModalTitle>
                <ModalDescription>
                  {selectedInvoice.id} • {selectedInvoice.client}
                </ModalDescription>
              </ModalHeader>
              
              <ModalBody className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <ModalCard color="blue">
                    <p className="text-gray-400 text-sm mb-1">Invoice ID</p>
                    <p className="text-white font-medium">{selectedInvoice.id}</p>
                  </ModalCard>
                  <ModalCard color="blue">
                    <p className="text-gray-400 text-sm mb-1">Status</p>
                    {getStatusBadge(selectedInvoice.status)}
                  </ModalCard>
                  <ModalCard color="green">
                    <p className="text-gray-400 text-sm mb-1">Amount</p>
                    <p className="text-white font-bold text-xl">${selectedInvoice.amount.toLocaleString()}</p>
                  </ModalCard>
                </div>
                
                <ModalCard>
                  <p className="text-gray-400 text-sm mb-2">Description</p>
                  <p className="text-white font-medium text-lg">{selectedInvoice.title}</p>
                  <p className="text-gray-300 mt-2">{selectedInvoice.description}</p>
                </ModalCard>
                
                <div className="grid grid-cols-2 gap-4">
                  <ModalInfoRow label="Client" value={selectedInvoice.client} />
                  <ModalInfoRow label="Category" value={selectedInvoice.category} />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <ModalInfoRow label="Submitted Date" value={new Date(selectedInvoice.submittedDate).toLocaleDateString()} />
                  <ModalInfoRow label="Due Date" value={new Date(selectedInvoice.dueDate).toLocaleDateString()} />
                </div>
                
                {selectedInvoice.paidDate && (
                  <ModalCard color="green">
                    <p className="text-gray-400 text-sm mb-1">Paid Date</p>
                    <p className="text-white font-medium">{new Date(selectedInvoice.paidDate).toLocaleDateString()}</p>
                  </ModalCard>
                )}
                
                <ModalCard>
                  <p className="text-gray-400 text-sm mb-3">Payment Method</p>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <CreditCard className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-white">{selectedInvoice.paymentMethod}</span>
                  </div>
                </ModalCard>
                
                <ModalCard>
                  <p className="text-gray-400 text-sm mb-3">Attachments</p>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Paperclip className="w-4 h-4 text-blue-400" />
                    </div>
                    <span className="text-white">{selectedInvoice.attachments} files attached</span>
                  </div>
                </ModalCard>
              </ModalBody>
              
              <ModalFooter>
                <Button
                  variant="outline"
                  className="border-gray-700 text-gray-400 hover:text-white"
                  onClick={() => setSelectedInvoice(null)}
                >
                  Close
                </Button>
                {selectedInvoice.status === 'pending' && (
                  <>
                    <Button
                      className="bg-red-600 hover:bg-red-700 text-white"
                      onClick={() => {
                        handleReject(selectedInvoice.id);
                        setSelectedInvoice(null);
                      }}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject Invoice
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => {
                        handleApprove(selectedInvoice.id);
                        setSelectedInvoice(null);
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Invoice
                    </Button>
                  </>
                )}
              </ModalFooter>
            </ModalContent>
          </Modal>
        )}
      </div>
    </AdminLayout>
  );
}