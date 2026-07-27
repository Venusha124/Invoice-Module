import React, { useState, useEffect } from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { calculateInvoiceTotals, formatCurrency, generateInvoiceId } from '../types/invoice';
import { X, Plus, Trash2, Calculator, Calendar, User, FileText, DollarSign } from 'lucide-react';

export const InvoiceModal = () => {
  const { 
    isInvoiceModalOpen, 
    setIsInvoiceModalOpen, 
    editingInvoice, 
    saveInvoice, 
    clients, 
    invoices, 
    companyProfile 
  } = useInvoices();

  const [formData, setFormData] = useState({
    id: '',
    clientId: '',
    clientName: '',
    clientEmail: '',
    clientAddress: '',
    clientTaxId: '',
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'Pending',
    currency: companyProfile.currency || 'USD',
    taxRate: 8,
    discountRate: 0,
    shippingFee: 0,
    items: [
      { id: Date.now().toString(), description: 'Professional Services / Software Development', quantity: 1, rate: 1000 }
    ],
    notes: 'Thank you for your business! Please remit payment according to terms.',
    terms: companyProfile.defaultTerms || 'Net 30 days.'
  });

  // Populate data when editing or creating
  useEffect(() => {
    if (editingInvoice) {
      setFormData({
        ...editingInvoice,
        items: editingInvoice.items && editingInvoice.items.length > 0 
          ? editingInvoice.items 
          : [{ id: Date.now().toString(), description: '', quantity: 1, rate: 0 }]
      });
    } else {
      setFormData({
        id: generateInvoiceId(invoices),
        clientId: clients[0]?.id || '',
        clientName: clients[0]?.name || '',
        clientEmail: clients[0]?.email || '',
        clientAddress: clients[0] ? `${clients[0].address}\n${clients[0].city}, ${clients[0].state} ${clients[0].zip}` : '',
        clientTaxId: clients[0]?.taxId || '',
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'Pending',
        currency: companyProfile.currency || 'USD',
        taxRate: 8,
        discountRate: 0,
        shippingFee: 0,
        items: [
          { id: '1', description: 'Web Application Development & Consulting', quantity: 1, rate: 2500 }
        ],
        notes: 'Thank you for your business! Please reference the invoice number when submitting payment.',
        terms: companyProfile.defaultTerms || 'Net 30 days.'
      });
    }
  }, [editingInvoice, isInvoiceModalOpen]);

  if (!isInvoiceModalOpen) return null;

  // Handle client picker dropdown selection
  const handleClientSelect = (clientId) => {
    const selected = clients.find((c) => c.id === clientId);
    if (selected) {
      setFormData((prev) => ({
        ...prev,
        clientId: selected.id,
        clientName: selected.name,
        clientEmail: selected.email,
        clientAddress: `${selected.address}\n${selected.city}, ${selected.state} ${selected.zip}`,
        clientTaxId: selected.taxId || '',
      }));
    }
  };

  // Line Item Handlers
  const handleItemChange = (id, field, value) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      }),
    }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        { id: Date.now().toString(), description: '', quantity: 1, rate: 0 },
      ],
    }));
  };

  const removeItem = (id) => {
    if (formData.items.length === 1) return;
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  // Live Calculations
  const totals = calculateInvoiceTotals(
    formData.items,
    formData.taxRate,
    formData.discountRate,
    formData.shippingFee
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.clientName.trim()) {
      alert('Please enter or select a Client Name');
      return;
    }
    saveInvoice(formData);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsInvoiceModalOpen(false)}>
      <div className="modal-content modal-content-lg" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {editingInvoice ? `Edit Invoice (${formData.id})` : 'Create New Invoice'}
            </h2>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
              Fill in client information, dates, line items, and payment terms
            </p>
          </div>
          <button className="btn btn-secondary btn-icon" onClick={() => setIsInvoiceModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Top Grid: Invoice ID, Status, Currency */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Invoice Number</label>
                <input
                  type="text"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  className="form-input"
                  style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Initial Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="form-select"
                >
                  <option value="Draft">Draft</option>
                  <option value="Pending">Pending / Sent</option>
                  <option value="Paid">Paid</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="form-select"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="CAD">CAD ($)</option>
                  <option value="AUD">AUD ($)</option>
                  <option value="JPY">JPY (¥)</option>
                </select>
              </div>
            </div>

            {/* Client Picker & Details */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-surface-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  <User size={16} color="var(--accent-primary)" />
                  <span>Billed To (Client Details)</span>
                </div>
                {clients.length > 0 && (
                  <select
                    onChange={(e) => handleClientSelect(e.target.value)}
                    className="form-select"
                    style={{ width: 'auto', fontSize: '0.8125rem' }}
                    defaultValue=""
                  >
                    <option value="" disabled>-- Select Saved Client --</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                )}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Client Name *</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Acme Corporation"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Client Email</label>
                  <input
                    type="email"
                    value={formData.clientEmail}
                    onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
                    placeholder="billing@acme.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Tax ID / VAT</label>
                  <input
                    type="text"
                    value={formData.clientTaxId}
                    onChange={(e) => setFormData({ ...formData, clientTaxId: e.target.value })}
                    placeholder="US-12345678"
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Billing Address</label>
                  <input
                    type="text"
                    value={formData.clientAddress}
                    onChange={(e) => setFormData({ ...formData, clientAddress: e.target.value })}
                    placeholder="Street Address, City, State, ZIP"
                    className="form-input"
                  />
                </div>
              </div>
            </div>

            {/* Dates Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Issue Date</label>
                <input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            {/* Line Items Table */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Line Items
                </span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={addItem}
                  style={{ padding: '0.375rem 0.75rem', fontSize: '0.8125rem' }}
                >
                  <Plus size={14} />
                  <span>Add Line Item</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {formData.items.map((item, index) => {
                  const lineSubtotal = (Number(item.quantity) || 0) * (Number(item.rate) || 0);

                  return (
                    <div 
                      key={item.id || index}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '2fr 80px 120px 120px 40px',
                        gap: '0.75rem',
                        alignItems: 'center',
                        background: 'var(--bg-surface)',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <input
                        type="text"
                        placeholder="Item name / description"
                        value={item.description}
                        onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                        className="form-input"
                      />

                      <input
                        type="number"
                        min="1"
                        placeholder="Qty"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                        className="form-input"
                      />

                      <input
                        type="number"
                        step="0.01"
                        placeholder="Rate / Price"
                        value={item.rate}
                        onChange={(e) => handleItemChange(item.id, 'rate', e.target.value)}
                        className="form-input"
                      />

                      <div style={{ fontWeight: 700, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.875rem' }}>
                        {formatCurrency(lineSubtotal, formData.currency)}
                      </div>

                      <button
                        type="button"
                        className="btn btn-danger btn-icon"
                        onClick={() => removeItem(item.id)}
                        disabled={formData.items.length === 1}
                        title="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Calculations & Totals Panel */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '0.5rem' }}>
              
              {/* Adjustments: Tax, Discount, Shipping */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Tax & Adjustments
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div className="form-group">
                    <label className="form-label">Tax Rate (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.taxRate}
                      onChange={(e) => setFormData({ ...formData, taxRate: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Discount (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={formData.discountRate}
                      onChange={(e) => setFormData({ ...formData, discountRate: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Shipping / Handling Fee</label>
                  <input
                    type="number"
                    step="1"
                    value={formData.shippingFee}
                    onChange={(e) => setFormData({ ...formData, shippingFee: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Summary Box */}
              <div style={{ background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal:</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatCurrency(totals.subtotal, formData.currency)}</span>
                </div>

                {totals.discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem', color: 'var(--text-emerald)' }}>
                    <span>Discount ({formData.discountRate}%):</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>-{formatCurrency(totals.discountAmount, formData.currency)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Tax ({formData.taxRate}%):</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>+{formatCurrency(totals.taxAmount, formData.currency)}</span>
                </div>

                {totals.shipping > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Shipping Fee:</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>+{formatCurrency(totals.shipping, formData.currency)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.875rem 0 0 0', marginTop: '0.5rem', fontSize: '1.125rem', fontWeight: 800 }}>
                  <span style={{ color: 'var(--text-primary)' }}>Grand Total:</span>
                  <span style={{ color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>{formatCurrency(totals.grandTotal, formData.currency)}</span>
                </div>
              </div>

            </div>

            {/* Notes & Terms */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Payment Notes</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Additional notes for client..."
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Terms & Conditions</label>
                <textarea
                  value={formData.terms}
                  onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
                  placeholder="Invoice terms..."
                  className="form-textarea"
                />
              </div>
            </div>

          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsInvoiceModalOpen(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                const draftData = { ...formData, status: 'Draft' };
                saveInvoice(draftData);
              }}
            >
              Save as Draft
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {editingInvoice ? 'Update Invoice' : 'Create & Save Invoice'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
