import React, { useState } from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { X, UserPlus, Trash2, Edit2, Users, Building, Mail, Phone, MapPin } from 'lucide-react';

export const ClientModal = () => {
  const { isClientModalOpen, setIsClientModalOpen, clients, saveClient, deleteClient } = useInvoices();
  
  const [editingClient, setEditingClient] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    taxId: ''
  });

  if (!isClientModalOpen) return null;

  const handleEdit = (client) => {
    setEditingClient(client);
    setFormData(client);
  };

  const handleAddNew = () => {
    setEditingClient(null);
    setFormData({
      id: `CLI-${String(clients.length + 1).padStart(3, '0')}`,
      name: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      country: 'United States',
      taxId: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    saveClient(formData);
    handleAddNew();
  };

  return (
    <div className="modal-overlay" onClick={() => setIsClientModalOpen(false)}>
      <div className="modal-content modal-content-lg" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--accent-primary)" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Client Directory</h2>
          </div>
          <button className="btn btn-secondary btn-icon" onClick={() => setIsClientModalOpen(false)}>
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          {/* Client List */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                Saved Clients ({clients.length})
              </span>
              <button className="btn btn-secondary" style={{ padding: '0.25rem 0.625rem', fontSize: '0.75rem' }} onClick={handleAddNew}>
                <UserPlus size={13} />
                <span>New Client</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '420px', overflowY: 'auto' }}>
              {clients.map((client) => (
                <div 
                  key={client.id}
                  style={{
                    padding: '1rem',
                    background: editingClient?.id === client.id ? 'var(--bg-surface-elevated)' : 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{client.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{client.email || 'No email'}</div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    <button className="btn btn-secondary btn-icon" onClick={() => handleEdit(client)}>
                      <Edit2 size={14} color="var(--accent-primary)" />
                    </button>
                    <button className="btn btn-secondary btn-icon" onClick={() => deleteClient(client.id)}>
                      <Trash2 size={14} color="var(--text-rose)" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ background: 'var(--bg-surface-elevated)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
              {editingClient ? 'Edit Client' : 'Add New Client'}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
              <div className="form-group">
                <label className="form-label">Company / Client Name *</label>
                <input 
                  type="text" 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Person</label>
                <input 
                  type="text" 
                  value={formData.contactPerson} 
                  onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })} 
                  className="form-input" 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                    className="form-input" 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input 
                    type="text" 
                    value={formData.phone} 
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                    className="form-input" 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input 
                  type="text" 
                  value={formData.address} 
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })} 
                  className="form-input" 
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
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

              <div className="form-group">
                <label className="form-label">Tax ID / VAT Number</label>
                <input 
                  type="text" 
                  value={formData.taxId} 
                  onChange={(e) => setFormData({ ...formData, taxId: e.target.value })} 
                  className="form-input" 
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                {editingClient ? 'Update Client' : 'Save Client'}
              </button>
            </div>
          </form>

        </div>

      </div>
    </div>
  );
};
