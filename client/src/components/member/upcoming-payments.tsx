import { Calendar, DollarSign, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UpcomingPayment {
  id: number;
  description: string;
  amount: number;
  dueDate: string;
  type: string;
}

interface UpcomingPaymentsProps {
  payments: UpcomingPayment[];
}

export default function UpcomingPayments({ payments }: UpcomingPaymentsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntil = (dateString: string) => {
    const today = new Date();
    const dueDate = new Date(dateString);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="card-glass">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Upcoming Payments</h3>
        <Button variant="secondary" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {payments.map((payment) => {
          const daysUntil = getDaysUntil(payment.dueDate);
          return (
            <div key={payment.id} className="glass p-4 rounded-md">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <DollarSign className="w-5 h-5 text-green-400" />
                    <h4 className="text-white font-medium">{payment.description}</h4>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-white/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(payment.dueDate)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {daysUntil > 0 ? `${daysUntil} days` : daysUntil === 0 ? 'Today' : 'Overdue'}
                    </span>
                    <span className="capitalize text-blue-400">{payment.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-white">{formatCurrency(payment.amount)}</p>
                  <p className={`text-sm ${
                    daysUntil > 7 ? 'text-green-400' :
                    daysUntil > 3 ? 'text-yellow-400' :
                    daysUntil > 0 ? 'text-orange-400' : 'text-red-400'
                  }`}>
                    {daysUntil > 0 ? `Due in ${daysUntil} days` : 
                     daysUntil === 0 ? 'Due today' : 'Overdue'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <Button variant="secondary" className="w-full">
          <ArrowRight className="w-4 h-4 mr-2" />
          View Payment History
        </Button>
      </div>
    </div>
  );
}