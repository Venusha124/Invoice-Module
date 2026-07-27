import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { calculateInvoiceTotals, formatCurrency, formatDate, STATUS_CONFIG } from '../types/invoice';
import { 
  X, 
  Printer, 
  Send, 
  Edit3, 
  CheckCircle, 
  Download, 
  Building, 
  CreditCard,
  Mail,
  Copy,
  Check
} from 'lucide-react';

export const InvoicePreview = () => {
  const { 
    isPreviewModalOpen, 
    setIsPreviewModalOpen, 
    selectedInvoice, 
    companyProfile, 
    updateInvoiceStatus,
    openEditInvoiceModal,
    showToast
  } = useInvoices();

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isPreviewModalOpen || !selectedInvoice) return null;

  const totals = calculateInvoiceTotals(
    selectedInvoice.items || [], 
    selectedInvoice.taxRate || 0, 
    selectedInvoice.discountRate || 0, 
    selectedInvoice.shippingFee || 0
  );

  const statusInfo = STATUS_CONFIG[selectedInvoice.status] || STATUS_CONFIG.Draft;
  const currency = selectedInvoice.currency || companyProfile.currency || 'USD';

  // Handle Print Action
  const handlePrint = () => {
    window.print();
  };

  // Copy simulated share link
  const handleCopyShareLink = () => {
    const link = `${window.location.origin}/invoice/${selectedInvoice.id}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    showToast('Payment / Invoice link copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsPreviewModalOpen(false)}>
      <div className="modal-content modal-content-lg" onClick={(e) => e.stopPropagation()}>
        
        {/* Top Control Bar (Hidden when printing) */}
        <div className="modal-header no-print">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
              {selectedInvoice.id}
            </h2>
            <span 
              className="badge" 
              style={{ backgroundColor: statusInfo.bg, color: statusInfo.text, borderColor: statusInfo.borderColor }}
            >
              <span className="badge-dot" />
              {selectedInvoice.status}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            
            <button className="btn btn-secondary" onClick={handlePrint}>
              <Printer size={16} />
              <span>Print / PDF</span>
            </button>

            <button className="btn btn-secondary" onClick={() => setIsEmailModalOpen(true)}>
              <Send size={16} />
              <span>Send Invoice</span>
            </button>

            <button className="btn btn-secondary" onClick={handleCopyShareLink}>
              {copiedLink ? <Check size={16} color="var(--text-emerald)" /> : <Copy size={16} />}
              <span>{copiedLink ? 'Copied' : 'Share Link'}</span>
            </button>

            {selectedInvoice.status !== 'Paid' && (
              <button 
                className="btn btn-success" 
                onClick={() => updateInvoiceStatus(selectedInvoice.id, 'Paid')}
              >
                <CheckCircle size={16} />
                <span>Mark Paid</span>
              </button>
            )}

            <button 
              className="btn btn-secondary btn-icon" 
              onClick={() => {
                setIsPreviewModalOpen(false);
                openEditInvoiceModal(selectedInvoice);
              }}
              title="Edit Invoice"
            >
              <Edit3 size={16} />
            </button>

            <button className="btn btn-secondary btn-icon" onClick={() => setIsPreviewModalOpen(false)}>
              <X size={18} />
            </button>

          </div>
        </div>

        {/* Modal Scrollable Body: Paper Invoice Layout */}
        <div className="modal-body printable-area" style={{ background: 'var(--bg-app)', padding: '2rem' }}>
          
          <div 
            className="printable-invoice"
            style={{ 
              background: 'var(--bg-surface)', 
              borderRadius: 'var(--radius-md)', 
              padding: '2.5rem',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-lg)',
              maxWidth: '800px',
              margin: '0 auto'
            }}
          >
            
            {/* Header: Company Logo & Info + Invoice Title */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1.75rem', marginBottom: '1.75rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-sm)', background: 'linear-gradient(135deg, var(--accent-primary) 0%, #818cf8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', color: '#fff', fontWeight: 800 }}>
                    {companyProfile.logo || '⚡'}
                  </div>
                  <h2 style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    {companyProfile.name}
                  </h2>
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  <div>{companyProfile.address}</div>
                  <div>{companyProfile.city}, {companyProfile.state} {companyProfile.zip}, {companyProfile.country}</div>
                  <div>Email: {companyProfile.email} | Tel: {companyProfile.phone}</div>
                  {companyProfile.taxId && <div>Tax ID: {companyProfile.taxId}</div>}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '0.05em', color: 'var(--accent-primary)', textTransform: 'uppercase' }}>
                  INVOICE
                </h1>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                  {selectedInvoice.id}
                </div>
                <div style={{ marginTop: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  <div><strong>Issue Date:</strong> {formatDate(selectedInvoice.issueDate)}</div>
                  <div><strong>Due Date:</strong> {formatDate(selectedInvoice.dueDate)}</div>
                  {selectedInvoice.paidDate && (
                    <div style={{ color: 'var(--text-emerald)', fontWeight: 700 }}>
                      <strong>Paid Date:</strong> {formatDate(selectedInvoice.paidDate)}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bill To & Payment Summary Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Billed To
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {selectedInvoice.clientName}
                </div>
                {selectedInvoice.clientEmail && (
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                    {selectedInvoice.clientEmail}
                  </div>
                )}
                {selectedInvoice.clientAddress && (
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', whiteSpace: 'pre-line' }}>
                    {selectedInvoice.clientAddress}
                  </div>
                )}
                {selectedInvoice.clientTaxId && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.375rem' }}>
                    Tax ID: {selectedInvoice.clientTaxId}
                  </div>
                )}
              </div>

              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                  Payment Status
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="badge" style={{ backgroundColor: statusInfo.bg, color: statusInfo.text, fontSize: '0.875rem', padding: '0.375rem 0.875rem' }}>
                    {selectedInvoice.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  Total Amount Due:
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                  {formatCurrency(totals.grandTotal, currency)}
                </div>
              </div>

            </div>

            {/* Items Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface-elevated)', borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '0.875rem 1rem', textAlign: 'left' }}>Item & Description</th>
                  <th style={{ padding: '0.875rem 1rem', textAlign: 'center', width: '80px' }}>Qty</th>
                  <th style={{ padding: '0.875rem 1rem', textAlign: 'right', width: '120px' }}>Rate</th>
                  <th style={{ padding: '0.875rem 1rem', textAlign: 'right', width: '130px' }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {selectedInvoice.items?.map((item, idx) => {
                  const itemAmount = (Number(item.quantity) || 0) * (Number(item.rate) || 0);

                  return (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '1rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                        {item.description}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                        {item.quantity}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                        {formatCurrency(item.rate, currency)}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>
                        {formatCurrency(itemAmount, currency)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Summary & Bank Transfer Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
              
              {/* Payment Instructions / Bank Info */}
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                  <CreditCard size={15} color="var(--accent-primary)" />
                  <span>Wire Transfer / Payment Details</span>
                </div>
                <div><strong>Bank Name:</strong> {companyProfile.bankName}</div>
                <div><strong>Account Name:</strong> {companyProfile.accountName}</div>
                <div><strong>Account Number:</strong> {companyProfile.accountNumber}</div>
                <div><strong>Routing Number:</strong> {companyProfile.routingNumber}</div>
                <div><strong>SWIFT / BIC:</strong> {companyProfile.swift}</div>
              </div>

              {/* Totals Table */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.375rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Subtotal:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatCurrency(totals.subtotal, currency)}</span>
                </div>

                {totals.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.375rem 0', borderBottom: '1px solid var(--border-color)', color: 'var(--text-emerald)' }}>
                    <span>Discount ({selectedInvoice.discountRate}%):</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>-{formatCurrency(totals.discountAmount, currency)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.375rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Tax ({selectedInvoice.taxRate}%):</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>+{formatCurrency(totals.taxAmount, currency)}</span>
                </div>

                {totals.shipping > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.375rem 0', borderBottom: '1px solid var(--border-color)' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Shipping:</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>+{formatCurrency(totals.shipping, currency)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0 0 0', marginTop: '0.375rem', fontSize: '1.25rem', fontWeight: 900 }}>
                  <span style={{ color: 'var(--text-primary)' }}>Total Due:</span>
                  <span style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>{formatCurrency(totals.grandTotal, currency)}</span>
                </div>
              </div>

            </div>

            {/* Notes & Terms Footer */}
            {(selectedInvoice.notes || selectedInvoice.terms) && (
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {selectedInvoice.notes && (
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>Notes:</strong>
                    <p style={{ marginTop: '0.25rem' }}>{selectedInvoice.notes}</p>
                  </div>
                )}
                {selectedInvoice.terms && (
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>Terms & Conditions:</strong>
                    <p style={{ marginTop: '0.25rem' }}>{selectedInvoice.terms}</p>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Simulated Send Email Modal */}
      {isEmailModalOpen && (
        <div className="modal-overlay" onClick={() => setIsEmailModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '500px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Send Invoice to Client</h3>
              <button className="btn btn-secondary btn-icon" onClick={() => setIsEmailModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Recipient Email</label>
                <input type="email" defaultValue={selectedInvoice.clientEmail} className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" defaultValue={`Invoice ${selectedInvoice.id} from ${companyProfile.name}`} className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Message Body</label>
                <textarea 
                  rows={4} 
                  defaultValue={`Dear ${selectedInvoice.clientName},\n\nPlease find attached invoice ${selectedInvoice.id} for ${formatCurrency(totals.grandTotal, currency)} due on ${formatDate(selectedInvoice.dueDate)}.\n\nThank you,\n${companyProfile.name}`} 
                  className="form-textarea" 
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setIsEmailModalOpen(false)}>Cancel</button>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setIsEmailModalOpen(false);
                  updateInvoiceStatus(selectedInvoice.id, 'Pending');
                  showToast(`Invoice ${selectedInvoice.id} sent to ${selectedInvoice.clientEmail || 'client'}!`);
                }}
              >
                <Send size={15} />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
