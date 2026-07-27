import React, { useState, useEffect } from 'react';
import { InvoiceContext } from './invoiceContextDefinition';
import { initialExportInvoice } from '../data/sampleData';

export const InvoiceProvider = ({ children }) => {
  // Studio Module State: Default to 'All Reports Suite' so ALL REPORTS ARE VISIBLE IMMEDIATELY!
  const [activeModule, setActiveModule] = useState('All Reports Suite');

  // Invoice Data State
  const [invoiceData, setInvoiceData] = useState(() => {
    const saved = localStorage.getItem('taprovia_invoice_data');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return initialExportInvoice;
  });

  // Toast notification
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  };

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('taprovia_invoice_data', JSON.stringify(invoiceData));
  }, [invoiceData]);

  // Update company profile
  const updateCompany = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      company: { ...prev.company, [field]: value }
    }));
  };

  // Update metadata field
  const updateInvoiceMeta = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      meta: { ...prev.meta, [field]: value }
    }));
  };

  const updatePackingMeta = (field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      packingMeta: { ...prev.packingMeta, [field]: value }
    }));
  };

  // Line Items Handlers
  const addLineItem = () => {
    const newItem = {
      id: Date.now().toString(),
      description: 'NEW EXPORT SERVICE / CHARGE',
      quantity: 1,
      unit: 'PCS',
      rate: 100.00,
      currency: invoiceData.meta.currency || 'AED',
      exRate: 1.00,
      tax: 0,
    };
    setInvoiceData((prev) => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
    showToast('Added new invoice charge item');
  };

  const updateLineItem = (id, field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    }));
  };

  const removeLineItem = (id) => {
    if (invoiceData.items.length === 1) return;
    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id)
    }));
    showToast('Removed invoice charge item', 'info');
  };

  // Packing Items Handlers
  const addPackingItem = () => {
    const newItem = {
      id: Date.now().toString(),
      productCode: 'NEW-ITEM',
      description: 'NEW EXPORT CARGO ITEM',
      unitQty: 50,
      packages: 'PALLET X 2',
      netWeight: 500,
      grossWeight: 550,
      vol: 5.00,
    };
    setInvoiceData((prev) => ({
      ...prev,
      packingItems: [...(prev.packingItems || []), newItem]
    }));
    showToast('Added new packing list cargo item');
  };

  const updatePackingItem = (id, field, value) => {
    setInvoiceData((prev) => ({
      ...prev,
      packingItems: (prev.packingItems || []).map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    }));
  };

  const removePackingItem = (id) => {
    if ((invoiceData.packingItems || []).length === 1) return;
    setInvoiceData((prev) => ({
      ...prev,
      packingItems: (prev.packingItems || []).filter((item) => item.id !== id)
    }));
    showToast('Removed packing list item', 'info');
  };

  // Reset to default sample data
  const resetData = () => {
    setInvoiceData(initialExportInvoice);
    showToast('Reset to original sample data', 'info');
  };

  // Print PDF handler
  const printPDF = () => {
    window.print();
  };

  return (
    <InvoiceContext.Provider
      value={{
        activeModule,
        setActiveModule,
        invoiceData,
        updateCompany,
        updateInvoiceMeta,
        updatePackingMeta,
        addLineItem,
        updateLineItem,
        removeLineItem,
        addPackingItem,
        updatePackingItem,
        removePackingItem,
        resetData,
        printPDF,
        toast,
        showToast
      }}
    >
      {children}
    </InvoiceContext.Provider>
  );
};
