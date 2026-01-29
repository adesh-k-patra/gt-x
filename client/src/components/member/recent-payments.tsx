import { DollarSign, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Payment {
  id: number;
  type: string;
  description: string;
  amount: number;
  date: string;
  status: string;
}

interface RecentPaymentsProps {
  payments: Payment[];
}

export default function RecentPayments({ payments }: RecentPaymentsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-secondary-green" />;
      case "pending":
        return <Clock className="w-4 h-4 text-accent-pink" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <Clock className="w-4 h-4 text-secondary" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-secondary-green/20 text-secondary-green";
      case "pending":
        return "bg-accent-pink/20 text-accent-pink";
      case "failed":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-secondary/20 text-secondary";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "salary":
        return "text-primary-blue";
      case "bonus":
        return "text-secondary-green";
      case "invoice":
        return "text-accent-purple";
      case "commission":
        return "text-accent-pink";
      default:
        return "text-secondary";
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
            <h3 className="text-xl font-semibold text-white">Recent Payments</h3>
            <p className="text-secondary text-sm">Your payment history</p>
          </div>
        </div>
        <Button variant="ghost" className="text-primary-blue hover:text-blue-300">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {payments.map((payment, index) => (
          <div
            key={payment.id}
            className="glass rounded-lg p-4 hover:bg-primary-blue/5 transition-all animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 neumorphic rounded-lg flex items-center justify-center">
                  <DollarSign className={`w-5 h-5 ${getTypeColor(payment.type)}`} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{payment.description}</h4>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm capitalize ${getTypeColor(payment.type)}`}>
                      {payment.type}
                    </span>
                    <span className="text-muted text-sm">•</span>
                    <span className="text-muted text-sm">{payment.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-secondary-green font-semibold text-lg">
                  {formatCurrency(payment.amount)}
                </p>
                <div className="flex items-center justify-end mt-1">
                  {getStatusIcon(payment.status)}
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs ${getStatusColor(payment.status)}`}>
                    {payment.status}
                  </span>
                </div>
              </div>
            </div>
            
            {payment.status === "pending" && (
              <div className="mt-3 pt-3 border-t border-primary-blue/20">
                <p className="text-accent-pink text-sm">
                  Payment is being processed and will be available in 1-2 business days.
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {payments.length === 0 && (
        <div className="text-center py-8">
          <DollarSign className="w-16 h-16 text-muted mx-auto mb-4" />
          <p className="text-secondary">No payments yet</p>
          <p className="text-muted text-sm">Your payment history will appear here</p>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-primary-blue/20">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-secondary text-sm">This Month</p>
            <p className="text-secondary-green font-semibold">
              {formatCurrency(payments
                .filter(p => p.status === "completed")
                .reduce((sum, p) => sum + p.amount, 0)
              )}
            </p>
          </div>
          <div>
            <p className="text-secondary text-sm">Pending</p>
            <p className="text-accent-pink font-semibold">
              {formatCurrency(payments
                .filter(p => p.status === "pending")
                .reduce((sum, p) => sum + p.amount, 0)
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}