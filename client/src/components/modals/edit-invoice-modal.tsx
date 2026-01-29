import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Save, FileText } from "lucide-react";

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
}

interface EditInvoiceModalProps {
  invoice: Invoice;
  onClose: () => void;
  onSave: (updatedInvoice: Partial<Invoice>) => void;
}

export default function EditInvoiceModal({ invoice, onClose, onSave }: EditInvoiceModalProps) {
  const [formData, setFormData] = useState({
    title: invoice.title,
    description: invoice.description,
    amount: invoice.amount.toString(),
    category: invoice.category,
    dueDate: invoice.dueDate
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      amount: parseFloat(formData.amount)
    });
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="card-glass max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Edit Invoice</h2>
          <Button variant="secondary" size="sm" onClick={onClose} style={{ color: '#000000' }} className="text-black">
            <X className="w-4 h-4 text-black" />
          </Button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Invoice Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="input-glass w-full"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={3}
              className="input-glass w-full resize-none"
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Amount
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                className="input-glass w-full"
                required
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                Category
              </label>
              <select 
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className="input-glass w-full"
              >
                <option value="coaching">Coaching</option>
                <option value="performance">Performance</option>
                <option value="content">Content</option>
                <option value="equipment">Equipment</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">
              Due Date
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleInputChange("dueDate", e.target.value)}
              className="input-glass w-full"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button variant="secondary" type="button" onClick={onClose} className="flex-1 text-black" style={{ color: '#000000' }}>
              <span className="text-black">Cancel</span>
            </Button>
            <Button variant="default" type="submit" className="flex-1" style={{ color: '#ffffff' }}>
              <Save className="w-4 h-4 mr-2 text-white" />
              <span className="text-white">Save Changes</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}