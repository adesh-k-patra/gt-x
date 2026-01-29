import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import ToastNotification from './toast-notification';

export interface Toast {
  id: string;
  title: string;
  description?: string;
  amount?: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'achievement' | 'payment';
  icon?: React.ReactNode;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  metadata?: {
    from?: string;
    to?: string;
    progress?: number;
    badge?: string;
  };
}

interface ToastContainerProps {
  toasts: Toast[];
  onClose: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!mounted) return null;

  const content = (
    <div className="fixed top-4 right-4 z-[10000] space-y-3">
      {toasts.map((toast) => (
        <ToastNotification
          key={toast.id}
          {...toast}
          onClose={() => onClose(toast.id)}
        />
      ))}
    </div>
  );

  return createPortal(content, document.body);
};

export default ToastContainer;