import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Download, Edit, Calendar, DollarSign, User, FileText, Clock, CheckCircle, AlertCircle, Paperclip, Building, Mail, Phone } from "lucide-react";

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
  submittedBy?: string;
  approvedBy?: string;
  notes?: string;
}

interface InvoiceViewModalProps {
  invoice: Invoice;
  onClose: () => void;
  onEdit?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  isAdmin?: boolean;
}

export default function InvoiceViewModal({ 
  invoice, 
  onClose, 
  onEdit, 
  onApprove, 
  onReject, 
  isAdmin = false 
}: InvoiceViewModalProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-500 text-white";
      case "approved":
        return "bg-[#1e3a5f] text-white";
      case "pending":
        return "bg-gray-500 text-white";
      case "rejected":
        return "bg-red-500 text-white";
      case "draft":
        return "bg-gray-400 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4" />;
      case "approved":
        return <FileText className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "rejected":
        return <X className="w-4 h-4" />;
      case "draft":
        return <Edit className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header Section - Dark Blue Background */}
        <div className="bg-[#1e3a5f] px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">Invoice Details</h2>
              <p className="text-gray-300 font-mono text-sm mt-1">{invoice.invoiceNumber}</p>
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
          {/* Invoice Information Card */}
          <div className="bg-gray-50 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{invoice.title}</h3>
                <p className="text-gray-600 leading-relaxed">{invoice.description}</p>
              </div>
              <span className={`px-4 py-2 ${getStatusBadge(invoice.status)} font-semibold text-sm flex items-center gap-2 ml-4`}>
                {getStatusIcon(invoice.status)}
                <span className="capitalize">{invoice.status}</span>
              </span>
            </div>
          </div>

          {/* Amount Display - Featured Section */}
          <div className="bg-[#1e3a5f] p-8 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-medium text-gray-300 mb-2">Invoice Amount</h4>
                <p className="text-4xl font-bold">${invoice.amount.toLocaleString()}</p>
              </div>
              <DollarSign className="w-16 h-16 text-white/20" />
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Due Date */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-red-100">
                  <Calendar className="w-5 h-5 text-red-600" />
                </div>
                <span className="text-gray-600 font-medium">Due Date</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {new Date(invoice.dueDate).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric',
                  year: 'numeric' 
                })}
              </p>
            </div>
            
            {/* Created Date */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gray-200">
                  <Calendar className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-600 font-medium">Created Date</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {new Date(invoice.createdDate).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric',
                  year: 'numeric' 
                })}
              </p>
            </div>
            
            {/* Category */}
            <div className="bg-gray-50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-[#1e3a5f]/10">
                  <FileText className="w-5 h-5 text-[#1e3a5f]" />
                </div>
                <span className="text-gray-600 font-medium">Category</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{invoice.category}</p>
            </div>
            
            {/* Submitted By */}
            {invoice.submittedBy && (
              <div className="bg-gray-50 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#1e3a5f]/10">
                    <User className="w-5 h-5 text-[#1e3a5f]" />
                  </div>
                  <span className="text-gray-600 font-medium">Submitted By</span>
                </div>
                <p className="text-xl font-bold text-gray-900">{invoice.submittedBy}</p>
              </div>
            )}
          </div>

          {/* Bill To Section */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Building className="w-5 h-5 text-[#1e3a5f]" />
                Bill To
              </h4>
              <div className="space-y-2">
                <p className="text-gray-900 font-semibold">GT Gaming Organization</p>
                <p className="text-gray-600">1234 Gaming Street</p>
                <p className="text-gray-600">Los Angeles, CA 90001</p>
                <div className="pt-3 space-y-1">
                  <p className="text-gray-600 flex items-center gap-2">
                    <Mail className="w-4 h-4" /> billing@gtgaming.com
                  </p>
                  <p className="text-gray-600 flex items-center gap-2">
                    <Phone className="w-4 h-4" /> +1 (555) 123-4567
                  </p>
                </div>
              </div>
            </div>

            {/* Attachments */}
            <div className="bg-gray-50 p-6">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Paperclip className="w-5 h-5 text-[#1e3a5f]" />
                Attachments
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white border border-gray-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">invoice-details.pdf</span>
                  </div>
                  <button className="text-[#1e3a5f] hover:text-[#2d4a6f] font-medium">
                    Download
                  </button>
                </div>
                <div className="flex items-center justify-between p-3 bg-white border border-gray-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-gray-500" />
                    <span className="text-gray-700 font-medium">receipts.zip</span>
                  </div>
                  <button className="text-[#1e3a5f] hover:text-[#2d4a6f] font-medium">
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          {invoice.notes && (
            <div className="bg-gray-50 p-6 mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Additional Notes</h4>
              <p className="text-gray-700 leading-relaxed">{invoice.notes}</p>
            </div>
          )}

          {/* Approval History */}
          {invoice.approvedBy && (
            <div className="bg-gray-50 p-6 mb-6">
              <h4 className="text-lg font-bold text-gray-900 mb-3">Approval History</h4>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-gray-700">
                  Approved by <span className="font-semibold text-gray-900">{invoice.approvedBy}</span> on{' '}
                  {new Date().toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric',
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 border-t-2 border-gray-200">
            <button 
              className="flex-1 bg-[#1e3a5f] text-white font-bold py-4 px-6 hover:bg-[#2d4a6f] transition-all duration-200 flex items-center justify-center gap-3 group"
            >
              <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Download Invoice
            </button>
            
            {invoice.status === "draft" && onEdit && (
              <button 
                onClick={onEdit}
                className="flex-1 bg-white text-gray-900 font-bold py-4 px-6 border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center justify-center gap-3 group"
              >
                <Edit className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Edit Invoice
              </button>
            )}
            
            {isAdmin && invoice.status === "pending" && (
              <>
                <button 
                  onClick={onApprove}
                  className="flex-1 bg-green-600 text-white font-bold py-4 px-6 hover:bg-green-700 transition-all duration-200 flex items-center justify-center gap-3 group"
                >
                  <CheckCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Approve
                </button>
                <button 
                  onClick={onReject}
                  className="flex-1 bg-red-600 text-white font-bold py-4 px-6 hover:bg-red-700 transition-all duration-200 flex items-center justify-center gap-3 group"
                >
                  <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Reject
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}