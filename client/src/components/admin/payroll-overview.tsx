import { Calendar, Clock, DollarSign, Users, Play, Pause, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PayrollOverview() {
  const { toast } = useToast();
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [processingPayroll, setProcessingPayroll] = useState(false);
  const currentPayroll = {
    period: "June 1-30, 2024",
    status: "draft",
    totalAmount: 12450.00,
    membersIncluded: 18,
    dueDate: "July 1, 2024",
    lastRun: "May 31, 2024"
  };

  const payrollItems = [
    {
      member: "Alex Chen",
      role: "Pro Player",
      type: "Salary",
      amount: 3200.00,
      hours: null,
      adjustments: [{ type: "bonus", amount: 500.00, description: "Tournament win bonus" }]
    },
    {
      member: "Sarah Kim",
      role: "Content Creator",
      type: "Hourly",
      amount: 2400.00,
      hours: 80,
      adjustments: []
    },
    {
      member: "Marcus Rodriguez",
      role: "Coach",
      type: "Salary",
      amount: 2800.00,
      hours: null,
      adjustments: []
    },
    {
      member: "Emily Foster",
      role: "Social Media Manager",
      type: "Contract",
      amount: 1850.00,
      hours: 60,
      adjustments: [{ type: "deduction", amount: -150.00, description: "Equipment advance" }]
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-accent-pink/20 text-accent-pink";
      case "processing":
        return "bg-primary-blue/20 text-primary-blue";
      case "completed":
        return "bg-secondary-green/20 text-secondary-green";
      default:
        return "bg-secondary/20 text-secondary";
    }
  };

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary-blue/20 rounded-lg flex items-center justify-center mr-4">
            <DollarSign className="w-6 h-6 text-primary-blue" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Current Payroll</h3>
            <p className="text-secondary text-sm">{currentPayroll.period}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(currentPayroll.status)}`}>
          {currentPayroll.status.toUpperCase()}
        </span>
      </div>

      {/* Payroll Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <DollarSign className="w-5 h-5 text-secondary-green" />
            <div>
              <p className="text-secondary text-sm">Total Amount</p>
              <p className="text-white font-semibold">{formatCurrency(currentPayroll.totalAmount)}</p>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Users className="w-5 h-5 text-primary-blue" />
            <div>
              <p className="text-secondary text-sm">Members</p>
              <p className="text-white font-semibold">{currentPayroll.membersIncluded}</p>
            </div>
          </div>
        </div>
        
        <div className="glass rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-accent-purple" />
            <div>
              <p className="text-secondary text-sm">Due Date</p>
              <p className="text-white font-semibold">{currentPayroll.dueDate}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Button 
          className="btn-primary"
          onClick={() => setShowProcessModal(true)}
        >
          <Play className="w-4 h-4 mr-2" />
          Process Payroll
        </Button>
        <Button 
          className="btn-secondary"
          onClick={() => setShowAdjustmentModal(true)}
        >
          <Settings className="w-4 h-4 mr-2" />
          Add Adjustments
        </Button>
        <Button 
          variant="ghost" 
          className="text-secondary hover:text-primary-blue"
          onClick={() => {
            toast({
              title: "Payroll Saved as Draft",
              description: "Payroll for June 1-30, 2024 has been saved as draft."
            });
          }}
        >
          <Pause className="w-4 h-4 mr-2" />
          Save as Draft
        </Button>
      </div>

      {/* Payroll Items Preview */}
      <div className="space-y-3">
        <h4 className="text-white font-semibold mb-3">Payroll Preview (Top 4)</h4>
        {payrollItems.slice(0, 4).map((item, index) => (
          <div key={index} className="glass rounded-lg p-4 hover:bg-primary-blue/5 transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-accent-purple/20 rounded-full flex items-center justify-center">
                  <span className="text-accent-purple text-sm font-semibold">
                    {item.member.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">{item.member}</p>
                  <p className="text-secondary text-sm">{item.role} • {item.type}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-secondary-green font-semibold">{formatCurrency(item.amount)}</p>
                {item.hours && (
                  <p className="text-muted text-sm">{item.hours} hours</p>
                )}
                {item.adjustments.length > 0 && (
                  <p className="text-accent-pink text-xs">
                    {item.adjustments.length} adjustment{item.adjustments.length > 1 ? 's' : ''}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-primary-blue/20 text-center">
        <Button 
          variant="ghost" 
          className="text-primary-blue hover:text-blue-300"
          onClick={() => window.location.href = "/admin/payroll"}
        >
          View Full Payroll Details
        </Button>
      </div>

      {/* Process Payroll Modal */}
      <Dialog open={showProcessModal} onOpenChange={setShowProcessModal}>
        <DialogContent className="bg-gray-900 border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Process Payroll</DialogTitle>
            <DialogDescription className="text-white/60">
              Review and confirm payroll processing for June 1-30, 2024
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 my-4">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-sm text-white/80 mb-2">Total Amount</p>
              <p className="text-2xl font-bold text-white">{formatCurrency(currentPayroll.totalAmount)}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-sm text-white/60">Members</p>
                <p className="text-lg font-semibold text-white">{currentPayroll.membersIncluded}</p>
              </div>
              <div className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-sm text-white/60">Due Date</p>
                <p className="text-lg font-semibold text-white">{currentPayroll.dueDate}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="payment-method" className="text-white">Payment Method</Label>
              <Select defaultValue="bank">
                <SelectTrigger id="payment-method" className="bg-gray-800 border-gray-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="paypal">PayPal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowProcessModal(false)}>
              Cancel
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => {
                setProcessingPayroll(true);
                setTimeout(() => {
                  setProcessingPayroll(false);
                  setShowProcessModal(false);
                  toast({
                    title: "Payroll Processing Started",
                    description: "Payroll for 18 members is being processed. You'll receive a notification when complete."
                  });
                }, 2000);
              }}
              disabled={processingPayroll}
            >
              {processingPayroll ? "Processing..." : "Process Payroll"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Adjustment Modal */}
      <Dialog open={showAdjustmentModal} onOpenChange={setShowAdjustmentModal}>
        <DialogContent className="bg-gray-900 border-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Add Payroll Adjustment</DialogTitle>
            <DialogDescription className="text-white/60">
              Add bonuses, deductions, or other adjustments to the current payroll
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 my-4">
            <div>
              <Label htmlFor="member-select" className="text-white">Select Member</Label>
              <Select>
                <SelectTrigger id="member-select" className="bg-gray-800 border-gray-700 text-white mt-2">
                  <SelectValue placeholder="Choose a member" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="alex">Alex Chen</SelectItem>
                  <SelectItem value="sarah">Sarah Kim</SelectItem>
                  <SelectItem value="marcus">Marcus Rodriguez</SelectItem>
                  <SelectItem value="emily">Emily Foster</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="adjustment-type" className="text-white">Adjustment Type</Label>
              <Select>
                <SelectTrigger id="adjustment-type" className="bg-gray-800 border-gray-700 text-white mt-2">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="bonus">Bonus</SelectItem>
                  <SelectItem value="deduction">Deduction</SelectItem>
                  <SelectItem value="reimbursement">Reimbursement</SelectItem>
                  <SelectItem value="overtime">Overtime</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="amount" className="text-white">Amount</Label>
              <Input 
                id="amount" 
                type="number" 
                placeholder="0.00" 
                className="bg-gray-800 border-gray-700 text-white mt-2"
              />
            </div>
            
            <div>
              <Label htmlFor="description" className="text-white">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Enter adjustment reason..." 
                className="bg-gray-800 border-gray-700 text-white mt-2"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="ghost" onClick={() => setShowAdjustmentModal(false)}>
              Cancel
            </Button>
            <Button 
              className="btn-primary"
              onClick={() => {
                setShowAdjustmentModal(false);
                toast({
                  title: "Adjustment Added",
                  description: "The payroll adjustment has been added successfully."
                });
              }}
            >
              Add Adjustment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}