import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { X, Building2, Save, CreditCard } from 'lucide-react';

export const CompanyProfileModal = () => {
  const { isProfileModalOpen, setIsProfileModalOpen, companyProfile, saveProfile } = useInvoices();
  const [formData, setFormData] = useState({ ...companyProfile });

  if (!isProfileModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    saveProfile(formData);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsProfileModalOpen(false)}>
      <div className="modal-content modal-content-lg" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Building2 size={20} color="var(--accent-primary)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Company & Billing Settings</h2>
          </div>
          <button className="btn btn-secondary btn-icon" onClick={() => setIsProfileModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* General Info */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Logo Emoji / Icon</label>
                <input 
                  type="text" 
                  value={formData.logo} 
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })} 
                  className="form-input" 
                  placeholder="⚡ or 🏢" 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Email</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                  className="form-input" 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input 
                  type="text" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                  className="form-input" 
                />
              </div>
            </div>

            {/* Address */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Address</label>
                <input 
                  type="text" 
                  value={formData.address} 
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })} 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input 
                  type="text" 
                  value={formData.city} 
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })} 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">State</label>
                <input 
                  type="text" 
                  value={formData.state} 
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })} 
                  className="form-input" 
                />
              </div>
              <div className="form-group">
                <label className="form-label">ZIP</label>
                <input 
                  type="text" 
                  value={formData.zip} 
                  onChange={(e) => setFormData({ ...formData, zip: e.target.value })} 
                  className="form-input" 
                />
              </div>
            </div>

            {/* Tax & Banking */}
            <div style={{ padding: '1.25rem', background: 'var(--bg-surface-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div style={{ fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                <CreditCard size={16} color="var(--accent-primary)" />
                <span>Bank Transfer Details (Displayed on Invoices)</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Bank Name</label>
                  <input 
                    type="text" 
                    value={formData.bankName} 
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })} 
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Account Name</label>
                  <input 
                    type="text" 
                    value={formData.accountName} 
                    onChange={(e) => setFormData({ ...formData, accountName: e.target.value })} 
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Account Number</label>
                  <input 
                    type="text" 
                    value={formData.accountNumber} 
                    onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })} 
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Routing / SWIFT</label>
                  <input 
                    type="text" 
                    value={formData.swift} 
                    onChange={(e) => setFormData({ ...formData, swift: e.target.value })} 
                    className="form-input" 
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Default Invoice Terms & Conditions</label>
              <textarea 
                value={formData.defaultTerms} 
                onChange={(e) => setFormData({ ...formData, defaultTerms: e.target.value })} 
                className="form-textarea" 
                rows={3} 
              />
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setIsProfileModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              <span>Save Business Profile</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
