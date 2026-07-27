import React from 'react';
import { useInvoices } from '../context/InvoiceContext';
import { 
  Plus, 
  Sun, 
  Moon, 
  Building2, 
  Users, 
  RotateCcw,
  Receipt
} from 'lucide-react';

export const Header = () => {
  const { 
    theme, 
    toggleTheme, 
    openCreateInvoiceModal, 
    setIsClientModalOpen, 
    setIsProfileModalOpen,
    resetToSampleData,
    companyProfile
  } = useInvoices();

  return (
    <header className="glass-card" style={{ marginBottom: '2rem', padding: '1rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand & Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
          <div 
            style={{ 
              width: '42px', 
              height: '42px', 
              borderRadius: 'var(--radius-md)', 
              background: 'linear-gradient(135deg, var(--accent-primary) 0%, #a855f7 100%)',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 4px 12px var(--accent-glow)',
              fontSize: '1.25rem'
            }}
          >
            {companyProfile.logo || <Receipt size={22} color="#fff" />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                {companyProfile.name || 'Invoice Studio'}
              </h1>
              <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>PRO</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Billing & Financial Invoice Command Center
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          
          <button 
            className="btn btn-secondary" 
            onClick={() => setIsClientModalOpen(true)}
            title="Manage Clients"
          >
            <Users size={16} />
            <span>Clients</span>
          </button>

          <button 
            className="btn btn-secondary" 
            onClick={() => setIsProfileModalOpen(true)}
            title="Company Settings"
          >
            <Building2 size={16} />
            <span>Settings</span>
          </button>

          <button 
            className="btn btn-secondary btn-icon" 
            onClick={resetToSampleData}
            title="Reset to Sample Data"
          >
            <RotateCcw size={16} />
          </button>

          <button 
            className="btn btn-secondary btn-icon" 
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#6366f1" />}
          </button>

          <button 
            className="btn btn-primary"
            onClick={openCreateInvoiceModal}
          >
            <Plus size={18} />
            <span>Create Invoice</span>
          </button>
        </div>

      </div>
    </header>
  );
};
