import { Clock, FileText, CreditCard, DollarSign, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface Approval {
  id: number;
  type: "invoice" | "expense" | "payout";
  title: string;
  submitter: string;
  amount: number;
  date: string;
  priority: "low" | "medium" | "high";
}

interface PendingApprovalsProps {
  approvals: Approval[];
}

export default function PendingApprovals({ approvals }: PendingApprovalsProps) {
  const getApprovalIcon = (type: string) => {
    switch (type) {
      case "invoice":
        return FileText;
      case "expense":
        return CreditCard;
      case "payout":
        return DollarSign;
      default:
        return Clock;
    }
  };

  const getApprovalColor = (type: string) => {
    switch (type) {
      case "invoice":
        return "text-accent-purple";
      case "expense":
        return "text-accent-pink";
      case "payout":
        return "text-secondary-green";
      default:
        return "text-secondary";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-400";
      case "medium":
        return "bg-accent-pink/20 text-accent-pink";
      case "low":
        return "bg-secondary-green/20 text-secondary-green";
      default:
        return "bg-secondary/20 text-secondary";
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleApprove = (id: number) => {
    console.log("Approve:", id);
  };

  const handleReject = (id: number) => {
    console.log("Reject:", id);
  };

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-accent-pink/20 rounded-lg flex items-center justify-center mr-4">
            <Clock className="w-6 h-6 text-accent-pink" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Pending Approvals</h3>
            <p className="text-secondary text-sm">{approvals.length} items waiting</p>
          </div>
        </div>
        <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
          {approvals.length}
        </span>
      </div>

      {approvals.length === 0 ? (
        <div className="text-center py-8">
          <CheckCircle className="w-16 h-16 text-secondary-green mx-auto mb-4" />
          <p className="text-secondary">All caught up!</p>
          <p className="text-muted text-sm">No pending approvals</p>
        </div>
      ) : (
        <div className="space-y-4">
          {approvals.map((approval, index) => {
            const Icon = getApprovalIcon(approval.type);
            const color = getApprovalColor(approval.type);
            
            return (
              <div
                key={approval.id}
                className="glass rounded-lg p-4 hover:bg-primary-blue/5 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${color}`} />
                    <div>
                      <h4 className="text-white font-semibold text-sm">{approval.title}</h4>
                      <p className="text-secondary text-xs">by {approval.submitter}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(approval.priority)}`}>
                    {approval.priority.toUpperCase()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-secondary-green font-semibold">
                    {formatCurrency(approval.amount)}
                  </span>
                  <span className="text-muted text-xs">{approval.date}</span>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={() => handleApprove(approval.id)}
                    className="flex-1 bg-secondary-green/20 hover:bg-secondary-green/30 text-secondary-green border border-secondary-green/30 hover:border-secondary-green/50 transition-all"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button
                    onClick={() => handleReject(approval.id)}
                    variant="outline"
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 hover:border-red-500/50 transition-all"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {approvals.length > 0 && (
        <div className="mt-6 pt-4 border-t border-primary-blue/20">
          <Button className="btn-primary w-full">
            Review All ({approvals.length})
          </Button>
        </div>
      )}
    </div>
  );
}