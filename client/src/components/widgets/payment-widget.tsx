import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PaymentDetailsModalDark from "@/components/modals/payment-details-modal-dark";
import PaymentReceiptModal from "@/components/modals/payment-receipt-modal";
import { 
  DollarSign, 
  Eye, 
  FileText,
  Clock,
  CheckCircle,
  CreditCard,
  AlertCircle,
  ArrowUpRight,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";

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

interface PaymentWidgetProps {
  title?: string;
  showViewAll?: boolean;
  limit?: number;
  compact?: boolean;
}

export default function PaymentWidget({ 
  title = "Recent Payments", 
  showViewAll = true,
  limit = 5,
  compact = false 
}: PaymentWidgetProps) {
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState<any>(null);

  // Sample payment data - in real app this would come from API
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
      description: "Tournament Performance Bonus",
      amount: 1200.00,
      status: "completed",
      date: "2024-06-28",
      paymentMethod: "Bank Transfer",
      category: "Performance",
      taxDeducted: 180.00,
      netAmount: 1020.00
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
      description: "Equipment Purchase",
      amount: 450.00,
      status: "processing",
      date: "2024-06-25",
      paymentMethod: "Bank Transfer",
      category: "Equipment"
    },
    {
      id: 5,
      transactionId: "TXN-2024-005",
      type: "commission",
      description: "Streaming Revenue Share",
      amount: 650.00,
      status: "completed",
      date: "2024-06-20",
      paymentMethod: "PayPal",
      category: "Content",
      processingFee: 20.00,
      netAmount: 630.00
    }
  ];

  const displayPayments = payments.slice(0, limit);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white";
      case "pending":
        return "bg-gray-600 text-white";
      case "processing":
        return "bg-[#1e3a5f] text-white";
      case "failed":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-3 h-3" />;
      case "pending":
        return <Clock className="w-3 h-3" />;
      case "processing":
        return <CreditCard className="w-3 h-3" />;
      case "failed":
        return <AlertCircle className="w-3 h-3" />;
      default:
        return <DollarSign className="w-3 h-3" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "salary":
        return "text-[#4ade80]";
      case "bonus":
        return "text-[#60a5fa]";
      case "invoice":
        return "text-[#c084fc]";
      case "reimbursement":
        return "text-[#fbbf24]";
      case "commission":
        return "text-[#f87171]";
      default:
        return "text-gray-400";
    }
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

  const totalAmount = displayPayments
    .filter(p => p.status === "completed")
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <>
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CardTitle className="text-white text-xl font-bold">{title}</CardTitle>
              {!compact && (
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-green-500/20">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-sm text-green-400 font-medium">
                    ${totalAmount.toLocaleString()} received
                  </span>
                </div>
              )}
            </div>
            {showViewAll && (
              <Link href="/member/payments">
                <a className="text-sm text-[#60a5fa] hover:text-[#93bbfc] font-medium flex items-center gap-1">
                  View All
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Link>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {displayPayments.map((payment) => (
            <div 
              key={payment.id} 
              className="p-4 bg-gray-800 border border-gray-700 hover:bg-gray-750 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className={`font-semibold ${compact ? 'text-sm' : 'text-base'} text-white`}>
                      {payment.description}
                    </h4>
                    <span className={`px-2 py-0.5 ${getStatusBadge(payment.status)} text-xs font-medium flex items-center gap-1`}>
                      {getStatusIcon(payment.status)}
                      <span className="capitalize">{payment.status}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className={`font-medium ${getTypeColor(payment.type)}`}>
                      {payment.type.charAt(0).toUpperCase() + payment.type.slice(1)}
                    </span>
                    <span>{new Date(payment.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}</span>
                    {!compact && <span>{payment.paymentMethod}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className={`font-bold text-white ${compact ? 'text-lg' : 'text-xl'}`}>
                      ${payment.amount.toLocaleString()}
                    </p>
                    {payment.taxDeducted && !compact && (
                      <p className="text-xs text-red-400">-${payment.taxDeducted} tax</p>
                    )}
                  </div>
                  {!compact && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        className="p-1.5 bg-gray-700 hover:bg-gray-600 border border-gray-600 transition-colors group"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-gray-400 group-hover:text-white" />
                      </button>
                      {payment.status === "completed" && (
                        <button
                          onClick={() => handleViewReceipt(payment)}
                          className="p-1.5 bg-[#1e3a5f] hover:bg-[#2d4a6f] transition-colors"
                          title="View Receipt"
                        >
                          <FileText className="w-4 h-4 text-white" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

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
    </>
  );
}