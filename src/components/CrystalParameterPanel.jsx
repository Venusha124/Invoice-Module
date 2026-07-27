import React, { useState } from 'react';
import { useInvoices } from '../context/useInvoices';
import { Filter, RefreshCw, X, Calendar, User, FileText, DollarSign, Ship } from 'lucide-react';

export const CrystalParameterPanel = ({ onClose }) => {
  const { invoiceData, updateInvoiceMeta, showToast } = useInvoices();
  const { meta } = invoiceData;

  const [dateFrom, setDateFrom] = useState(meta.date || '2026-01-05');
  const [dateTo, setDateTo] = useState('2026-12-31');
  const [customer, setCustomer] = useState(meta.customerName || 'AHMAD TEA FZ-LLC');
  const [invoiceNo, setInvoiceNo] = useState(meta.invoiceNo || 'SALINV20260100006');
  const [currency, setCurrency] = useState(meta.currency || 'AED');
  const [vessel, setVessel] = useState(meta.vesselVoyage || 'FESCO YANINA / K27W');

  const handleApplyParameters = (e) => {
    e.preventDefault();
    updateInvoiceMeta('date', dateFrom);
    updateInvoiceMeta('customerName', customer);
    updateInvoiceMeta('invoiceNo', invoiceNo);
    updateInvoiceMeta('currency', currency);
    updateInvoiceMeta('vesselVoyage', vessel);
    showToast('Crystal Report parameters executed successfully!');
    if (onClose) onClose();
  };

  return (
    <div className="crystal-param-panel no-print">
      <div className="param-header">
        <div className="param-title">
          <Filter size={16} color="#38bdf8" />
          <span>Crystal Report Parameters</span>
        </div>
        {onClose && (
          <button className="param-close-btn" onClick={onClose}>
            <X size={16} />
          </button>
        )}
      </div>

      <form onSubmit={handleApplyParameters} className="param-form">
        
        {/* Date Range */}
        <div className="param-field">
          <label><Calendar size={13} /> Start Date (From):</label>
          <input 
            type="date" 
            value={dateFrom} 
            onChange={(e) => setDateFrom(e.target.value)} 
            className="param-input"
          />
        </div>

        <div className="param-field">
          <label><Calendar size={13} /> End Date (To):</label>
          <input 
            type="date" 
            value={dateTo} 
            onChange={(e) => setDateTo(e.target.value)} 
            className="param-input"
          />
        </div>

        {/* Customer Filter */}
        <div className="param-field">
          <label><User size={13} /> Customer / Consignee:</label>
          <input 
            type="text" 
            value={customer} 
            onChange={(e) => setCustomer(e.target.value)} 
            className="param-input"
          />
        </div>

        {/* Invoice # Filter */}
        <div className="param-field">
          <label><FileText size={13} /> Invoice / Doc #:</label>
          <input 
            type="text" 
            value={invoiceNo} 
            onChange={(e) => setInvoiceNo(e.target.value)} 
            className="param-input"
          />
        </div>

        {/* Currency Filter */}
        <div className="param-field">
          <label><DollarSign size={13} /> Report Currency:</label>
          <select 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)} 
            className="param-input"
          >
            <option value="AED">AED - UAE Dirham</option>
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="LKR">LKR - Sri Lankan Rupee</option>
          </select>
        </div>

        {/* Vessel Filter */}
        <div className="param-field">
          <label><Ship size={13} /> Vessel / Voyage:</label>
          <input 
            type="text" 
            value={vessel} 
            onChange={(e) => setVessel(e.target.value)} 
            className="param-input"
          />
        </div>

        <button type="submit" className="param-submit-btn">
          <RefreshCw size={14} />
          <span>Execute Report (Refresh RPT)</span>
        </button>

      </form>
    </div>
  );
};
