import React, { createContext, useContext, useState, useCallback } from 'react';
import ToastContainer, { Toast } from '@/components/ui/toast-container';

interface ToastContextType {
  showToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToastNotification = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastNotification must be used within a ToastProvider');
  }
  return context;
};

// Preset toast functions for common scenarios
export const toastPresets = {
  invoiceApproved: (amount: string, invoiceId?: string) => ({
    title: 'Invoice Approved',
    description: invoiceId ? `Invoice ${invoiceId} has been approved for payment.` : 'Invoice has been approved for payment.',
    amount,
    type: 'payment' as const,
    metadata: {
      badge: 'Approved'
    }
  }),
  
  paymentReceived: (amount: string, from?: string) => ({
    title: 'Payment Received',
    description: from ? `Payment received from ${from}` : 'Payment has been received successfully.',
    amount,
    type: 'payment' as const,
    metadata: {
      from,
      badge: 'Completed'
    }
  }),
  
  goalCompleted: (goalName: string, reward?: string) => ({
    title: 'Goal Completed!',
    description: `Congratulations! You've completed "${goalName}"`,
    amount: reward,
    type: 'achievement' as const,
    metadata: {
      badge: 'Achievement'
    }
  }),
  
  contractSigned: (contractName: string, value?: string) => ({
    title: 'Contract Signed',
    description: `${contractName} has been successfully signed.`,
    amount: value,
    type: 'success' as const,
    action: {
      label: 'View Contract',
      onClick: () => window.location.href = '/admin/contracts'
    }
  }),
  
  teamMemberAdded: (memberName: string) => ({
    title: 'Team Member Added',
    description: `${memberName} has been successfully added to your team.`,
    type: 'success' as const,
    metadata: {
      badge: 'New'
    }
  }),
  
  sponsorshipActivated: (sponsorName: string, value?: string) => ({
    title: 'Sponsorship Activated',
    description: `Partnership with ${sponsorName} is now active.`,
    amount: value,
    type: 'achievement' as const,
    metadata: {
      badge: 'Active'
    }
  }),
  
  payrollProcessed: (count: number, totalAmount: string) => ({
    title: 'Payroll Processed',
    description: `Successfully processed payments for ${count} team members.`,
    amount: totalAmount,
    type: 'payment' as const,
    metadata: {
      badge: `${count} Payments`
    }
  }),
  
  error: (title: string, description?: string) => ({
    title,
    description,
    type: 'error' as const,
    duration: 7000
  }),
  
  warning: (title: string, description?: string) => ({
    title,
    description,
    type: 'warning' as const
  }),
  
  info: (title: string, description?: string) => ({
    title,
    description,
    type: 'info' as const
  })
};