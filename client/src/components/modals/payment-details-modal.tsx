import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Download, Calendar, DollarSign, CreditCard, Clock, CheckCircle, AlertCircle, FileText, ArrowRight } from "lucide-react";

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

interface PaymentDetailsModalProps {
  payment: Payment;
  onClose: () => void;
}

export default function PaymentDetailsModal({ payment, onClose }: PaymentDetailsModalProps) {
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

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "salary":
        return { label: "Salary", color: "text-[#1e3a5f]", bg: "bg-[#1e3a5f]/10" };
      case "bonus":
        return { label: "Bonus", color: "text-green-600", bg: "bg-green-50" };
      case "invoice":
        return { label: "Invoice", color: "text-[#1e3a5f]", bg: "bg-[#1e3a5f]/10" };
      case "reimbursement":
        return { label: "Reimbursement", color: "text-gray-600", bg: "bg-gray-100" };
      case "commission":
        return { label: "Commission", color: "text-red-600", bg: "bg-red-50" };
      default:
        return { label: type, color: "text-gray-600", bg: "bg-gray-100" };
    }
  };

  const netAmount = payment.netAmount || (payment.amount - (payment.taxDeducted || 0) - (payment.processingFee || 0));
  const typeInfo = getTypeLabel(payment.type);

  return (
    <div 
      className="fixed inset-0 z-[100] bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section - Dark Blue Background */}
        <div className="bg-[#1e3a5f] px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">Payment Details</h2>
              <p className="text-gray-300 font-mono text-sm mt-1">{payment.transactionId}</p>
            </div>
            <button 
              className="p-2 bg-white/10 hover:bg-white/20 transition-all duration-200 group"
              onClick={onClose}
            >
              <X className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-88px)]">
          {/* Payment Information Card */}
          <div className="bg-gray-50 p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{payment.description}</h3>
            <div className="flex items-center gap-3">
              <span className={`px-4 py-2 ${typeInfo.bg} ${typeInfo.color} font-semibold text-sm`}>
                {typeInfo.label}
              </span>
              <span className={`px-4 py-2 ${getStatusBadge(payment.status)} font-semibold text-sm flex items-center gap-2`}>
                {getStatusIcon(payment.status)}
                <span className="capitalize">{payment.status}</span>
              </span>
            </div>
          </div>

          {/* Amount Breakdown Section */}
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Amount Breakdown</h4>
            <div className="border-2 border-gray-200">
              {/* Gross Amount */}
              <div className="flex items-center justify-between p-5 bg-white border-b border-gray-200">
                <span className="text-gray-700 font-medium">Gross Amount</span>
                <span className="text-2xl font-bold text-gray-900">${payment.amount.toLocaleString()}</span>
              </div>
              
              {/* Tax Deducted */}
              {payment.taxDeducted && (
                <div className="flex items-center justify-between p-5 bg-red-50 border-b border-gray-200">
                  <span className="text-red-700 font-medium">Tax Deducted</span>
                  <span className="text-xl font-bold text-red-600">-${payment.taxDeducted.toFixed(2)}</span>
                </div>
              )}
              
              {/* Processing Fee */}
              {payment.processingFee && (
                <div className="flex items-center justify-between p-5 bg-gray-50 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">Processing Fee</span>
                  <span className="text-xl font-bold text-gray-600">-${payment.processingFee.toFixed(2)}</span>
                </div>
              )}
              
              {/* Net Amount */}
              <div className="flex items-center justify-between p-5 bg-[#1e3a5f] text-white">
                <span className="font-bold text-lg">Net Amount</span>
                <span className="text-3xl font-bold">${netAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Payment Details Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {/* Payment Date */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-[#1e3a5f]" />
                <span className="text-gray-600 font-medium">Payment Date</span>
              </div>
              <p className="text-gray-900 font-bold text-lg">
                {new Date(payment.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric' 
                })}
              </p>
            </div>
            
            {/* Payment Method */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-5 h-5 text-[#1e3a5f]" />
                <span className="text-gray-600 font-medium">Payment Method</span>
              </div>
              <p className="text-gray-900 font-bold text-lg">{payment.paymentMethod}</p>
            </div>
            
            {/* Category */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-[#1e3a5f]" />
                <span className="text-gray-600 font-medium">Category</span>
              </div>
              <p className="text-gray-900 font-bold text-lg">{payment.category}</p>
            </div>
            
            {/* Transaction ID */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-[#1e3a5f]" />
                <span className="text-gray-600 font-medium">Transaction ID</span>
              </div>
              <p className="text-gray-700 font-mono text-sm bg-white p-2 border border-gray-200">
                {payment.transactionId}
              </p>
            </div>
          </div>

          {/* Recipient Information */}
          {(payment.recipientName || payment.recipientEmail) && (
            <div className="bg-gray-50 p-6 mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Recipient Information</h4>
              <div className="space-y-3">
                {payment.recipientName && (
                  <div className="flex items-center justify-between bg-white p-4 border border-gray-200">
                    <span className="text-gray-600 font-medium">Name</span>
                    <span className="text-gray-900 font-bold">{payment.recipientName}</span>
                  </div>
                )}
                {payment.recipientEmail && (
                  <div className="flex items-center justify-between bg-white p-4 border border-gray-200">
                    <span className="text-gray-600 font-medium">Email</span>
                    <span className="text-gray-900 font-bold">{payment.recipientEmail}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Notes */}
          {payment.notes && (
            <div className="bg-gray-50 p-6 mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Additional Notes</h4>
              <p className="text-gray-700 leading-relaxed">{payment.notes}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t-2 border-gray-200">
            <button 
              className="flex-1 bg-[#1e3a5f] text-white font-bold py-4 px-6 hover:bg-[#2d4a6f] transition-all duration-200 flex items-center justify-center gap-3 group"
            >
              <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Download Receipt
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:translate-x-1" />
            </button>
            
            {payment.status === "completed" && (
              <button 
                className="flex-1 bg-white text-gray-900 font-bold py-4 px-6 border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-3 group"
              >
                <FileText className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Tax Document
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}