import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialInvoices, initialClients, initialCompanyProfile } from '../data/sampleData';
import { isInvoiceOverdue } from '../types/invoice';

const InvoiceContext = createContext(null);

export const InvoiceProvider = ({ children }) => {
  // LocalStorage state initialization
  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('inv_module_invoices');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialInvoices;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('inv_module_clients');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialClients;
  });

  const [companyProfile, setCompanyProfile] = useState(() => {
    const saved = localStorage.getItem('inv_module_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialCompanyProfile;
  });

  // Dark/Light Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('inv_module_theme') || 'dark';
  });

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // All, Paid, Pending, Overdue, Draft
  const [dateSort, setDateSort] = useState('newest'); // newest, oldest, amount-high, amount-low

  // Modal States
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Toast Notification state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('inv_module_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('inv_module_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('inv_module_profile', JSON.stringify(companyProfile));
  }, [companyProfile]);

  useEffect(() => {
    localStorage.setItem('inv_module_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Invoice CRUD Operations
  const saveInvoice = (invoiceData) => {
    if (editingInvoice) {
      setInvoices((prev) =>
        prev.map((inv) => (inv.id === invoiceData.id ? { ...invoiceData, updatedAt: new Date().toISOString() } : inv))
      );
      showToast(`Invoice ${invoiceData.id} updated successfully!`);
    } else {
      setInvoices((prev) => [invoiceData, ...prev]);
      showToast(`Invoice ${invoiceData.id} created successfully!`);
    }
    setIsInvoiceModalOpen(false);
    setEditingInvoice(null);
  };

  const deleteInvoice = (id) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
    if (selectedInvoice?.id === id) {
      setSelectedInvoice(null);
      setIsPreviewModalOpen(false);
    }
    showToast(`Invoice ${id} deleted`, 'info');
  };

  const updateInvoiceStatus = (id, newStatus) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id === id) {
          const updated = { ...inv, status: newStatus };
          if (newStatus === 'Paid') {
            updated.paidDate = new Date().toISOString().split('T')[0];
          }
          return updated;
        }
        return inv;
      })
    );

    if (selectedInvoice?.id === id) {
      setSelectedInvoice((prev) => ({
        ...prev,
        status: newStatus,
        paidDate: newStatus === 'Paid' ? new Date().toISOString().split('T')[0] : prev?.paidDate,
      }));
    }

    showToast(`Invoice status changed to ${newStatus}`);
  };

  const duplicateInvoice = (invoiceToDuplicate) => {
    const newId = `INV-${new Date().getFullYear()}-${String(invoices.length + 1).padStart(3, '0')}`;
    const duplicated = {
      ...invoiceToDuplicate,
      id: newId,
      status: 'Draft',
      issueDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };
    setInvoices((prev) => [duplicated, ...prev]);
    showToast(`Duplicated as ${newId}`);
  };

  // Client CRUD
  const saveClient = (clientData) => {
    if (clients.some((c) => c.id === clientData.id)) {
      setClients((prev) => prev.map((c) => (c.id === clientData.id ? clientData : c)));
      showToast(`Client ${clientData.name} updated`);
    } else {
      setClients((prev) => [...prev, clientData]);
      showToast(`New client ${clientData.name} added`);
    }
  };

  const deleteClient = (clientId) => {
    setClients((prev) => prev.filter((c) => c.id !== clientId));
    showToast('Client deleted', 'info');
  };

  // Profile Save
  const saveProfile = (updatedProfile) => {
    setCompanyProfile(updatedProfile);
    setIsProfileModalOpen(false);
    showToast('Company profile updated successfully');
  };

  // Modal Triggers
  const openCreateInvoiceModal = () => {
    setEditingInvoice(null);
    setIsInvoiceModalOpen(true);
  };

  const openEditInvoiceModal = (invoice) => {
    setEditingInvoice(invoice);
    setIsInvoiceModalOpen(true);
  };

  const openPreviewModal = (invoice) => {
    setSelectedInvoice(invoice);
    setIsPreviewModalOpen(true);
  };

  // Reset to Sample Data
  const resetToSampleData = () => {
    setInvoices(initialInvoices);
    setClients(initialClients);
    setCompanyProfile(initialCompanyProfile);
    showToast('Reset to sample data', 'info');
  };

  return (
    <InvoiceContext.Provider
      value={{
        invoices,
        clients,
        companyProfile,
        theme,
        toggleTheme,
        searchTerm,
        setSearchTerm,
        statusFilter,
        setStatusFilter,
        dateSort,
        setDateSort,
        isInvoiceModalOpen,
        setIsInvoiceModalOpen,
        editingInvoice,
        openCreateInvoiceModal,
        openEditInvoiceModal,
        isPreviewModalOpen,
        setIsPreviewModalOpen,
        selectedInvoice,
        openPreviewModal,
        isClientModalOpen,
        setIsClientModalOpen,
        isProfileModalOpen,
        setIsProfileModalOpen,
        saveInvoice,
        deleteInvoice,
        updateInvoiceStatus,
        duplicateInvoice,
        saveClient,
        deleteClient,
        saveProfile,
        resetToSampleData,
        toast,
        showToast,
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};

export const useInvoices = () => {
  const context = useContext(InvoiceContext);
  if (!context) {
    throw new Error('useInvoices must be used within an InvoiceProvider');
  }
  return context;
};
