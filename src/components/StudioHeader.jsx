import React from 'react';
import { useInvoices } from '../context/useInvoices';
import { 
  Layers, 
  FileCheck, 
  Package, 
  TrendingUp, 
  Plus, 
  RotateCcw, 
  Printer 
} from 'lucide-react';

export const StudioHeader = () => {
  const { activeModule, setActiveModule, addLineItem, resetData, printPDF } = useInvoices();

  return (
    <header className="studio-header no-print">
      
      {/* Brand Title */}
      <div className="studio-brand">
        <div className="studio-brand-icon">⚓</div>
        <span>TAPROVIA Export Studio</span>
      </div>

      {/* Report Module Tabs */}
      <div className="module-tabs">
        <button
          className={`tab-btn ${activeModule === 'All Reports Suite' ? 'active' : ''}`}
          onClick={() => setActiveModule('All Reports Suite')}
        >
          <Layers size={14} />
          <span>📄 All Reports Suite</span>
        </button>

        <button
          className={`tab-btn ${activeModule === 'Invoice Module' ? 'active' : ''}`}
          onClick={() => setActiveModule('Invoice Module')}
        >
          <FileCheck size={14} />
          <span>📋 Commercial Invoice</span>
        </button>

        <button
          className={`tab-btn ${activeModule === 'Packing List' ? 'active' : ''}`}
          onClick={() => setActiveModule('Packing List')}
        >
          <Package size={14} />
          <span>📦 Packing List</span>
        </button>

        <button
          className={`tab-btn ${activeModule === 'Export Report' ? 'active' : ''}`}
          onClick={() => setActiveModule('Export Report')}
        >
          <TrendingUp size={14} />
          <span>📈 Export Report</span>
        </button>
      </div>

      {/* Top Action Buttons */}
      <div className="header-actions">
        <button className="btn-header" onClick={addLineItem}>
          <Plus size={14} />
          <span>+ Add Item</span>
        </button>

        <button className="btn-header" onClick={resetData}>
          <RotateCcw size={14} />
          <span>Reset Data</span>
        </button>

        <button className="btn-header btn-emerald" onClick={printPDF}>
          <Printer size={14} />
          <span>Print / Save PDF</span>
        </button>
      </div>

    </header>
  );
};
