import { useState } from "react";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import AITooltip from "@/components/ui/ai-tooltip";
import { 
  Plus, 
  Calendar, 
  DollarSign, 
  Users, 
  Download,
  Filter,
  Search,
  MoreHorizontal,
  Play,
  Pause,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Eye,
  Send,
  UserCheck,
  XCircle
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function PayrollPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("current");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showPayrollDetails, setShowPayrollDetails] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const { toast } = useToast();
  
  const stats = [
    {
      title: "Total Payroll",
      value: "$125,000",
      change: "+24.8%",
      icon: DollarSign,
      trend: "up"
    },
    {
      title: "Active Employees", 
      value: "45",
      change: "+8",
      icon: Users,
      trend: "up"
    },
    {
      title: "Average Salary",
      value: "$2,778",
      change: "+12%",
      icon: TrendingUp,
      trend: "up"
    },
    {
      title: "Pending Payments",
      value: "12",
      change: "-3",
      icon: Clock,
      trend: "down"
    }
  ];

  const payrollRuns = [
    {
      id: 1,
      period: "PAY-001",
      title: "January 2025 Salaries",
      status: "pending",
      employees: 45,
      totalAmount: 125000,
      processedDate: null,
      dueDate: "2025-01-31",
      description: "Monthly salaries and bonuses for all team members",
      badges: ["Monthly", "Salaries"]
    },
    {
      id: 2,
      period: "PAY-002",
      title: "Tournament Bonuses",
      status: "processed",
      employees: 12,
      totalAmount: 45000,
      processedDate: "2024-12-28",
      dueDate: "2024-12-30",
      description: "Performance bonuses for championship win",
      badges: ["Bonus", "Tournament"]
    },
    {
      id: 3,
      period: "PAY-003",
      title: "Content Creator Payouts",
      status: "pending",
      employees: 8,
      totalAmount: 22400,
      processedDate: null,
      dueDate: "2025-01-15",
      description: "Monthly content creation compensation",
      badges: ["Content", "Monthly"]
    },
    {
      id: 4,
      period: "PAY-004",
      title: "December 2024 Salaries",
      status: "completed",
      employees: 42,
      totalAmount: 118500,
      processedDate: "2024-12-01",
      dueDate: "2024-12-01",
      description: "Monthly salaries for December 2024",
      badges: ["Monthly", "Completed"]
    }
  ];

  const employees = [
    {
      id: 1,
      name: "Alex Chen",
      role: "Pro Player",
      department: "Competitive",
      baseSalary: 8500,
      bonuses: 2500,
      deductions: 500,
      netPay: 10500,
      status: "active",
      paymentMethod: "Bank Transfer",
      lastPaid: "2024-12-01"
    },
    {
      id: 2,
      name: "Sarah Kim",
      role: "Content Creator",
      department: "Marketing",
      baseSalary: 5500,
      bonuses: 1200,
      deductions: 200,
      netPay: 6500,
      status: "active",
      paymentMethod: "PayPal",
      lastPaid: "2024-12-01"
    },
    {
      id: 3,
      name: "Marcus Johnson",
      role: "Team Coach",
      department: "Competitive",
      baseSalary: 7000,
      bonuses: 1500,
      deductions: 300,
      netPay: 8200,
      status: "pending",
      paymentMethod: "Bank Transfer",
      lastPaid: "2024-11-01"
    },
    {
      id: 4,
      name: "Emily Davis",
      role: "Community Manager",
      department: "Operations",
      baseSalary: 4500,
      bonuses: 800,
      deductions: 150,
      netPay: 5150,
      status: "active",
      paymentMethod: "Crypto Wallet",
      lastPaid: "2024-12-01"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Completed</Badge>;
      case 'processed':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 rounded-none">Processed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 rounded-none">Pending</Badge>;
      case 'active':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30 rounded-none">Active</Badge>;
      default:
        return <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30 rounded-none">Unknown</Badge>;
    }
  };

  const handleProcessPayment = (employeeId?: number) => {
    const endpoint = employeeId ? `/api/admin/payroll/process/${employeeId}` : "/api/admin/payroll/process-all";
    const requestData = employeeId ? { employeeId } : { period: selectedPeriod };
    
    apiRequest("POST", endpoint, requestData)
      .then(() => {
        toast({
          title: "Payment Processed",
          description: employeeId ? "Payment processed successfully for the employee." : "All pending payments have been processed.",
        });
        // Refresh data if needed
      })
      .catch(error => {
        toast({
          title: "Payment Failed",
          description: error.message || "Failed to process payment. Please try again.",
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
              <AITooltip 
                context="payroll-management" 
                userRole="admin"
                feature="payroll"
                trigger="hover"
                size="lg"
              >
                <h1 className="text-3xl font-bold text-white mb-2">Payroll Management</h1>
              </AITooltip>
              <p className="text-gray-400">Process and manage employee payments efficiently</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-none">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button className="btn-primary rounded-none">
                <Plus className="w-4 h-4 mr-2" />
                New Payroll Run
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 border border-white/10 rounded-none hover:border-red-500/50 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {stat.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={`text-sm ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="p-3 glass-card bg-white/5 rounded-none">
                  <stat.icon className="w-6 h-6 text-red-400" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payroll Runs Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Payroll Runs</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search payroll runs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/5 border-white/10 text-white placeholder-gray-400 w-64 rounded-none"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white rounded-none">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processed">Processed</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            {payrollRuns.map((run) => (
              <div
                key={run.id}
                className="glass-card p-6 border border-white/10 rounded-none hover:border-red-500/50 transition-all cursor-pointer"
                onClick={() => setShowPayrollDetails(true)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold text-white">{run.period}</h3>
                      {getStatusBadge(run.status)}
                      {run.badges.map((badge, idx) => (
                        <Badge key={idx} variant="outline" className="border-white/20 text-gray-300 rounded-none">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-gray-400 text-sm mb-3">{run.title}</p>
                    <p className="text-gray-500 text-xs">{run.description}</p>
                    
                    <div className="flex items-center gap-6 mt-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300">{run.employees} Employees</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-300">Due: {run.dueDate}</span>
                      </div>
                      {run.processedDate && (
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-gray-300">Processed: {run.processedDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl font-bold text-white">${run.totalAmount.toLocaleString()}</p>
                    <div className="flex items-center gap-2 mt-4">
                      {run.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            className="bg-red-500 hover:bg-red-600 text-white rounded-none"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleProcessPayment();
                            }}
                          >
                            <Send className="w-4 h-4 mr-1" />
                            Process
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10 rounded-none"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-gray-400 hover:text-white rounded-none"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employee Payroll Table */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-6">Employee Payroll Details</h2>
          <div className="glass-card border border-white/10 rounded-none overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-4 text-gray-400 font-medium">Employee</th>
                    <th className="text-left p-4 text-gray-400 font-medium">Department</th>
                    <th className="text-right p-4 text-gray-400 font-medium">Base Salary</th>
                    <th className="text-right p-4 text-gray-400 font-medium">Bonuses</th>
                    <th className="text-right p-4 text-gray-400 font-medium">Deductions</th>
                    <th className="text-right p-4 text-gray-400 font-medium">Net Pay</th>
                    <th className="text-center p-4 text-gray-400 font-medium">Status</th>
                    <th className="text-center p-4 text-gray-400 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-white">{employee.name}</p>
                          <p className="text-sm text-gray-400">{employee.role}</p>
                        </div>
                      </td>
                      <td className="p-4 text-gray-300">{employee.department}</td>
                      <td className="p-4 text-right text-white font-medium">${employee.baseSalary.toLocaleString()}</td>
                      <td className="p-4 text-right text-green-400">+${employee.bonuses.toLocaleString()}</td>
                      <td className="p-4 text-right text-red-400">-${employee.deductions.toLocaleString()}</td>
                      <td className="p-4 text-right text-white font-bold">${employee.netPay.toLocaleString()}</td>
                      <td className="p-4 text-center">{getStatusBadge(employee.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-gray-400 hover:text-white rounded-none"
                            onClick={() => setSelectedEmployee(employee)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {employee.status === 'pending' && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-green-400 hover:text-green-300 rounded-none"
                              onClick={() => handleProcessPayment(employee.id)}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Employee Details Dialog */}
        <Dialog open={!!selectedEmployee} onOpenChange={() => setSelectedEmployee(null)}>
          <DialogContent className="glass-card border border-white/10 bg-gray-900 backdrop-blur-xl max-w-2xl">
            <DialogHeader className="relative pb-6 border-b border-white/10">
              <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Employee Payroll Details
              </DialogTitle>
              <DialogDescription className="text-gray-400 mt-2">
                Complete payroll breakdown for {selectedEmployee?.name}
              </DialogDescription>
            </DialogHeader>
            {selectedEmployee && (
              <div className="space-y-6 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card p-5 bg-purple-500/10 border border-purple-500/30 rounded-lg hover:bg-purple-500/20 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">Employee</p>
                    <p className="text-white font-semibold text-lg">{selectedEmployee.name}</p>
                    <p className="text-gray-300 text-sm mt-1">{selectedEmployee.role}</p>
                  </div>
                  <div className="glass-card p-5 bg-blue-500/10 border border-blue-500/30 rounded-lg hover:bg-blue-500/20 transition-all duration-300">
                    <p className="text-gray-400 text-sm mb-2">Department</p>
                    <p className="text-white font-semibold text-lg">{selectedEmployee.department}</p>
                    <p className="text-gray-300 text-sm mt-1">Last Paid: {selectedEmployee.lastPaid}</p>
                  </div>
                </div>
                
                <div className="glass-card bg-white/5 border border-white/10 rounded-lg p-5 space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                    <span className="text-gray-300 font-medium">Base Salary</span>
                    <span className="text-white font-semibold text-lg">${selectedEmployee.baseSalary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-500/10 hover:bg-green-500/20 transition-all">
                    <span className="text-white/80 font-medium">Bonuses</span>
                    <span className="text-green-400 font-semibold text-lg">+${selectedEmployee.bonuses.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-500/10 hover:bg-red-500/20 transition-all">
                    <span className="text-white/80 font-medium">Deductions</span>
                    <span className="text-red-400 font-semibold text-lg">-${selectedEmployee.deductions.toLocaleString()}</span>
                  </div>
                  <div className="border-t-2 border-white/30 pt-4">
                    <div className="flex justify-between items-center p-4 bg-purple-500/20 backdrop-blur hover:bg-purple-500/30 transition-all">
                      <span className="text-white font-bold text-lg">Net Pay</span>
                      <span className="text-3xl font-bold text-white">${selectedEmployee.netPay.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-5 bg-white/5 backdrop-blur border border-white/20 hover:bg-white/10 transition-all">
                  <div>
                    <p className="text-white/60 text-sm mb-1">Payment Method</p>
                    <p className="text-white font-semibold text-lg">{selectedEmployee.paymentMethod}</p>
                  </div>
                  <div className="transform hover:scale-110 transition-all">
                    {getStatusBadge(selectedEmployee.status)}
                  </div>
                </div>
                
                <div className="flex gap-3 justify-end">
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 rounded-none"
                    onClick={() => setSelectedEmployee(null)}
                  >
                    Close
                  </Button>
                  {selectedEmployee.status === 'pending' && (
                    <Button
                      className="bg-green-500 hover:bg-green-600 text-white rounded-none"
                      onClick={() => {
                        handleProcessPayment(selectedEmployee.id);
                        setSelectedEmployee(null);
                      }}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Payment
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}