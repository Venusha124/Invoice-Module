import React from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { calculateInvoiceTotals, formatCurrency, formatDate, STATUS_CONFIG } from '../types/invoice';
import { 
  Search, 
  Eye, 
  Edit3, 
  CheckCircle, 
  Copy, 
  Trash2, 
  ArrowUpDown, 
  FileCheck2,
  Calendar,
  User,
  Plus
} from 'lucide-react';

export const InvoiceList = () => {
  const { 
    invoices, 
    searchTerm, 
    setSearchTerm, 
    statusFilter, 
    setStatusFilter, 
    dateSort, 
    setDateSort,
    openPreviewModal,
    openEditInvoiceModal,
    updateInvoiceStatus,
    duplicateInvoice,
    deleteInvoice,
    openCreateInvoiceModal,
    companyProfile
  } = useInvoices();

  // Filter & Sort Logic
  const filteredInvoices = invoices.filter((inv) => {
    // Search match
    const matchesSearch = 
      inv.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.clientEmail.toLowerCase().includes(searchTerm.toLowerCase());

    // Status filter match
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Sorting
  const sortedInvoices = [...filteredInvoices].sort((a, b) => {
    const totalA = calculateInvoiceTotals(a.items, a.taxRate, a.discountRate, a.shippingFee).grandTotal;
    const totalB = calculateInvoiceTotals(b.items, b.taxRate, b.discountRate, b.shippingFee).grandTotal;

    if (dateSort === 'newest') return new Date(b.issueDate || 0) - new Date(a.issueDate || 0);
    if (dateSort === 'oldest') return new Date(a.issueDate || 0) - new Date(b.issueDate || 0);
    if (dateSort === 'amount-high') return totalB - totalA;
    if (dateSort === 'amount-low') return totalA - totalB;
    return 0;
  });

  const filterTabs = ['All', 'Paid', 'Pending', 'Overdue', 'Draft'];

  return (
    <div className="glass-card" style={{ padding: '1.5rem' }}>
      
      {/* Search & Controls Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
        
        {/* Status Tabs */}
        <div style={{ display: 'flex', gap: '0.375rem', background: 'var(--bg-surface-elevated)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.8125rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                cursor: 'pointer',
                background: statusFilter === tab ? 'var(--accent-primary)' : 'transparent',
                color: statusFilter === tab ? '#ffffff' : 'var(--text-secondary)',
                transition: 'all var(--transition-fast)'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search Bar & Sort Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, maxWidth: '520px' }}>
          
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: '0.875rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search by invoice ID, client name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
            <ArrowUpDown size={14} color="var(--text-muted)" />
            <select
              value={dateSort}
              onChange={(e) => setDateSort(e.target.value)}
              className="form-select"
              style={{ width: 'auto', fontSize: '0.8125rem' }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="amount-high">Amount: High to Low</option>
              <option value="amount-low">Amount: Low to High</option>
            </select>
          </div>

        </div>

      </div>

      {/* Invoice Table Grid */}
      {sortedInvoices.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3.5rem 1rem', color: 'var(--text-muted)' }}>
          <FileCheck2 size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>No Invoices Found</h3>
          <p style={{ fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            {searchTerm || statusFilter !== 'All' 
              ? 'Try adjusting your search terms or filter settings.' 
              : 'Get started by creating your very first invoice.'}
          </p>
          <button className="btn btn-primary" onClick={openCreateInvoiceModal}>
            <Plus size={16} />
            <span>Create Invoice</span>
          </button>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '0.875rem 1rem' }}>Invoice ID</th>
                <th style={{ padding: '0.875rem 1rem' }}>Client</th>
                <th style={{ padding: '0.875rem 1rem' }}>Dates</th>
                <th style={{ padding: '0.875rem 1rem' }}>Status</th>
                <th style={{ padding: '0.875rem 1rem', textAlign: 'right' }}>Total Amount</th>
                <th style={{ padding: '0.875rem 1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedInvoices.map((invoice) => {
                const totals = calculateInvoiceTotals(
                  invoice.items || [], 
                  invoice.taxRate || 0, 
                  invoice.discountRate || 0, 
                  invoice.shippingFee || 0
                );
                const statusInfo = STATUS_CONFIG[invoice.status] || STATUS_CONFIG.Draft;

                return (
                  <tr 
                    key={invoice.id}
                    style={{ 
                      borderBottom: '1px solid var(--border-color)',
                      transition: 'background-color var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface-elevated)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    {/* Invoice ID */}
                    <td style={{ padding: '1rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      <span 
                        onClick={() => openPreviewModal(invoice)}
                        style={{ color: 'var(--accent-primary)', cursor: 'pointer', textDecoration: 'none' }}
                      >
                        {invoice.id}
                      </span>
                    </td>

                    {/* Client Info */}
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--bg-slate-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <User size={14} color="var(--text-secondary)" />
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{invoice.clientName}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{invoice.clientEmail}</div>
                        </div>
                      </div>
                    </td>

                    {/* Dates */}
                    <td style={{ padding: '1rem', fontSize: '0.8125rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary)' }}>
                        <Calendar size={13} color="var(--text-muted)" />
                        <span>Issued: {formatDate(invoice.issueDate)}</span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.125rem' }}>
                        Due: {formatDate(invoice.dueDate)}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td style={{ padding: '1rem' }}>
                      <span 
                        className="badge"
                        style={{ 
                          backgroundColor: statusInfo.bg, 
                          color: statusInfo.text,
                          borderColor: statusInfo.borderColor || 'transparent'
                        }}
                      >
                        <span className="badge-dot" />
                        {invoice.status}
                      </span>
                    </td>

                    {/* Total Amount */}
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 800, fontFamily: 'var(--font-mono)', fontSize: '1rem' }}>
                      {formatCurrency(totals.grandTotal, invoice.currency || companyProfile.currency)}
                    </td>

                    {/* Action Buttons */}
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
                        
                        <button 
                          className="btn btn-secondary btn-icon"
                          onClick={() => openPreviewModal(invoice)}
                          title="View / Print Preview"
                        >
                          <Eye size={15} color="var(--accent-primary)" />
                        </button>

                        <button 
                          className="btn btn-secondary btn-icon"
                          onClick={() => openEditInvoiceModal(invoice)}
                          title="Edit Invoice"
                        >
                          <Edit3 size={15} color="var(--text-secondary)" />
                        </button>

                        {invoice.status !== 'Paid' && (
                          <button 
                            className="btn btn-secondary btn-icon"
                            onClick={() => updateInvoiceStatus(invoice.id, 'Paid')}
                            title="Mark as Paid"
                          >
                            <CheckCircle size={15} color="var(--text-emerald)" />
                          </button>
                        )}

                        <button 
                          className="btn btn-secondary btn-icon"
                          onClick={() => duplicateInvoice(invoice)}
                          title="Duplicate Invoice"
                        >
                          <Copy size={15} color="var(--text-muted)" />
                        </button>

                        <button 
                          className="btn btn-secondary btn-icon"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete invoice ${invoice.id}?`)) {
                              deleteInvoice(invoice.id);
                            }
                          }}
                          title="Delete Invoice"
                        >
                          <Trash2 size={15} color="var(--text-rose)" />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
