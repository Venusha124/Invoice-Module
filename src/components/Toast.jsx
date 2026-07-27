import React from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

export const Toast = () => {
  const { toast } = useInvoices();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle size={18} color="var(--text-emerald)" />,
    error: <AlertCircle size={18} color="var(--text-rose)" />,
    info: <Info size={18} color="var(--accent-primary)" />,
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 2000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.875rem 1.25rem',
        background: 'var(--bg-surface-elevated)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lg)',
        color: 'var(--text-primary)',
        fontSize: '0.875rem',
        fontWeight: 600,
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {icons[toast.type] || icons.success}
      <span>{toast.message}</span>
    </div>
  );
};
