import { X, Download, Share2, Printer, Check, Shield, Lock } from "lucide-react";

interface PaymentReceipt {
  id: string;
  transactionId: string;
  date: string;
  amount: number;
  tax: number;
  fees: number;
  netAmount: number;
  recipientName: string;
  recipientEmail: string;
  paymentMethod: string;
  status: "completed" | "pending" | "processing";
  description: string;
  category: string;
  companyDetails: {
    name: string;
    address: string;
    taxId: string;
    email: string;
    phone: string;
  };
}

interface PaymentReceiptModalProps {
  receipt: PaymentReceipt;
  onClose: () => void;
}

export default function PaymentReceiptModal({ receipt, onClose }: PaymentReceiptModalProps) {
  const companyDetails = receipt.companyDetails || {
    name: "GT Pay Now",
    address: "1234 Gaming Boulevard, Los Angeles, CA 90001",
    taxId: "TAX-ID-123456",
    email: "finance@gtpay.com",
    phone: "+1 (555) 123-4567"
  };

  return (
    <div 
      className="fixed inset-0 z-[200] bg-gray-900/95 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-900 max-w-2xl w-full max-h-[95vh] overflow-hidden shadow-2xl border border-gray-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Premium Dark Design */}
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 border-b border-gray-800">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#1e3a5f] rounded-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">Payment Receipt</h2>
                <p className="text-gray-400 text-sm mt-1">Secure Digital Receipt</p>
              </div>
            </div>
            <button 
              className="p-2 bg-gray-800 hover:bg-gray-700 transition-all duration-200 group rounded-lg"
              onClick={onClose}
            >
              <X className="h-5 w-5 text-gray-400 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-green-400" />
              <span className="text-sm text-gray-400">Encrypted & Secure</span>
            </div>
            {receipt.status === "completed" && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                <Check className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-semibold">Payment Completed</span>
              </div>
            )}
          </div>
        </div>

        {/* Receipt Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(95vh-200px)]">
          {/* Transaction Details */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-gray-500 text-sm">Transaction ID</p>
                <p className="text-white font-mono text-lg">{receipt.transactionId}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Date & Time</p>
                <p className="text-white font-medium">
                  {new Date(receipt.date).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric',
                    year: 'numeric' 
                  })}
                </p>
                <p className="text-gray-400 text-sm">
                  {new Date(receipt.date).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6" />

            {/* From/To Section */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">FROM</h3>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-white font-semibold">{companyDetails.name}</p>
                  <p className="text-gray-400 text-sm mt-1">{companyDetails.address}</p>
                  <p className="text-gray-400 text-sm">Tax ID: {companyDetails.taxId}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">TO</h3>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-white font-semibold">{receipt.recipientName}</p>
                  <p className="text-gray-400 text-sm mt-1">{receipt.recipientEmail}</p>
                  <p className="text-gray-400 text-sm">Payment Method: {receipt.paymentMethod}</p>
                </div>
              </div>
            </div>

            {/* Payment Description */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">PAYMENT DETAILS</h3>
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h4 className="text-white font-semibold text-lg mb-2">{receipt.description}</h4>
                <p className="text-gray-400">Category: {receipt.category}</p>
              </div>
            </div>

            {/* Amount Breakdown */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-400 mb-3">AMOUNT BREAKDOWN</h3>
              <div className="bg-gray-800/50 rounded-lg border border-gray-700 overflow-hidden">
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Gross Amount</span>
                    <span className="text-white font-semibold text-lg">${receipt.amount.toLocaleString()}</span>
                  </div>
                  {receipt.tax > 0 && (
                    <>
                      <div className="h-px bg-gray-700" />
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Tax Deducted</span>
                        <span className="text-red-400 font-medium">-${receipt.tax.toFixed(2)}</span>
                      </div>
                    </>
                  )}
                  {receipt.fees > 0 && (
                    <>
                      <div className="h-px bg-gray-700" />
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Processing Fee</span>
                        <span className="text-gray-400 font-medium">-${receipt.fees.toFixed(2)}</span>
                      </div>
                    </>
                  )}
                </div>
                <div className="bg-[#1e3a5f] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold text-lg">Net Amount</span>
                    <span className="text-white font-bold text-2xl">${receipt.netAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="bg-gray-800/30 p-4 rounded-lg border border-gray-700 mb-8">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#1e3a5f] mt-0.5" />
                <div className="flex-1">
                  <p className="text-gray-400 text-sm">
                    This receipt is digitally signed and encrypted. Transaction ID: {receipt.transactionId} 
                    can be used to verify the authenticity of this payment.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="text-center text-gray-500 text-sm">
              <p className="mb-2">For questions about this payment, contact:</p>
              <p className="text-gray-400">
                {companyDetails.email} • {companyDetails.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons - Dark Theme */}
        <div className="bg-gray-800 p-6 border-t border-gray-700">
          <div className="flex gap-3">
            <button className="flex-1 bg-[#1e3a5f] text-white font-semibold py-3 px-6 hover:bg-[#2d4a6f] transition-all duration-200 flex items-center justify-center gap-2 group">
              <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Download PDF
            </button>
            <button className="flex-1 bg-gray-700 text-white font-semibold py-3 px-6 hover:bg-gray-600 transition-all duration-200 flex items-center justify-center gap-2 group">
              <Printer className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Print
            </button>
            <button className="flex-1 bg-gray-700 text-white font-semibold py-3 px-6 hover:bg-gray-600 transition-all duration-200 flex items-center justify-center gap-2 group">
              <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}