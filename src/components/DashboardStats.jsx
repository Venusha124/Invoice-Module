import React from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { calculateInvoiceTotals, formatCurrency, isInvoiceOverdue } from '../types/invoice';
import { DollarSign, Clock, AlertTriangle, CheckCircle2, FileText } from 'lucide-react';

export const DashboardStats = () => {
  const { invoices, statusFilter, setStatusFilter, companyProfile } = useInvoices();

  // Compute metrics
  let totalRevenue = 0;
  let pendingReceivables = 0;
  let overdueAmount = 0;
  let paidCount = 0;
  let pendingCount = 0;
  let overdueCount = 0;
  let draftCount = 0;

  invoices.forEach((inv) => {
    const totals = calculateInvoiceTotals(
      inv.items || [], 
      inv.taxRate || 0, 
      inv.discountRate || 0, 
      inv.shippingFee || 0
    );

    const isOverdue = isInvoiceOverdue(inv.dueDate, inv.status);

    if (inv.status === 'Paid') {
      totalRevenue += totals.grandTotal;
      paidCount++;
    } else if (inv.status === 'Draft') {
      draftCount++;
    } else if (isOverdue || inv.status === 'Overdue') {
      overdueAmount += totals.grandTotal;
      overdueCount++;
    } else {
      pendingReceivables += totals.grandTotal;
      pendingCount++;
    }
  });

  const currency = companyProfile.currency || 'USD';

  const stats = [
    {
      title: 'Total Revenue Paid',
      amount: formatCurrency(totalRevenue, currency),
      count: `${paidCount} invoices`,
      icon: CheckCircle2,
      color: 'var(--text-emerald)',
      bgColor: 'var(--bg-emerald-subtle)',
      borderColor: 'var(--border-emerald)',
      filterKey: 'Paid',
    },
    {
      title: 'Pending Receivables',
      amount: formatCurrency(pendingReceivables, currency),
      count: `${pendingCount} awaiting payment`,
      icon: Clock,
      color: 'var(--text-amber)',
      bgColor: 'var(--bg-amber-subtle)',
      borderColor: 'var(--border-amber)',
      filterKey: 'Pending',
    },
    {
      title: 'Overdue Payments',
      amount: formatCurrency(overdueAmount, currency),
      count: `${overdueCount} require attention`,
      icon: AlertTriangle,
      color: 'var(--text-rose)',
      bgColor: 'var(--bg-rose-subtle)',
      borderColor: 'var(--border-rose)',
      filterKey: 'Overdue',
    },
    {
      title: 'Draft Invoices',
      amount: `${draftCount} Drafts`,
      count: `Total ${invoices.length} invoices`,
      icon: FileText,
      color: 'var(--text-slate)',
      bgColor: 'var(--bg-slate-subtle)',
      borderColor: 'var(--border-slate)',
      filterKey: 'Draft',
    },
  ];

  return (
    <div style={{ marginBottom: '2rem' }}>
      
      {/* 4 KPI Cards */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '1.25rem',
          marginBottom: '1.5rem'
        }}
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const isSelected = statusFilter === stat.filterKey;

          return (
            <div
              key={idx}
              className="glass-card glass-card-hover"
              onClick={() => setStatusFilter(isSelected ? 'All' : stat.filterKey)}
              style={{
                padding: '1.25rem 1.5rem',
                cursor: 'pointer',
                borderColor: isSelected ? stat.color : 'var(--border-color)',
                boxShadow: isSelected ? `0 0 16px ${stat.bgColor}` : undefined,
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {stat.title}
                </span>
                <div 
                  style={{ 
                    padding: '0.5rem', 
                    borderRadius: 'var(--radius-sm)', 
                    background: stat.bgColor, 
                    color: stat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Icon size={18} />
                </div>
              </div>

              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                {stat.amount}
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.375rem' }}>
                {stat.count}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
