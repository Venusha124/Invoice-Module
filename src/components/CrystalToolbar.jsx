import React from 'react';
import { useInvoices } from '../context/useInvoices';
import { exportToCrystalCSV, triggerCrystalPrint } from '../utils/crystalExporter';
import { 
  FileSpreadsheet, 
  Printer, 
  FileText, 
  SlidersHorizontal, 
  ChevronLeft, 
  ChevronRight, 
  SkipBack, 
  SkipForward,
  ZoomIn,
  Sparkles
} from 'lucide-react';

export const CrystalToolbar = ({ 
  zoomLevel, 
  setZoomLevel, 
  showParameters, 
  setShowParameters 
}) => {
  const { activeModule, setActiveModule, invoiceData, showToast } = useInvoices();

  const handleExportCSV = () => {
    exportToCrystalCSV(activeModule, invoiceData);
    showToast('Crystal Report dataset exported to CSV successfully!');
  };

  const handleExportPDF = () => {
    triggerCrystalPrint();
  };

  return (
    <div className="crystal-toolbar no-print">
      
      {/* Left: Crystal Brand & RPT Template Picker */}
      <div className="crystal-brand-group">
        <div className="crystal-badge">
          <Sparkles size={15} color="#38bdf8" />
          <span>Crystal Reports</span>
        </div>

        <select 
          className="crystal-select rpt-picker"
          value={activeModule}
          onChange={(e) => setActiveModule(e.target.value)}
        >
          <option value="Invoice Module">RPT_SALINV_01.rpt (Commercial Invoice)</option>
          <option value="Packing List">RPT_SALPKL_02.rpt (Export Packing List)</option>
          <option value="Export Report">RPT_EXPNAV_03.rpt (Export Summary Report)</option>
        </select>
      </div>

      {/* Middle: Pagination Controls & Zoom Slider */}
      <div className="crystal-controls-group">
        
        {/* Pagination Bar */}
        <div className="crystal-page-nav">
          <button className="crystal-nav-btn" title="First Page"><SkipBack size={13} /></button>
          <button className="crystal-nav-btn" title="Previous Page"><ChevronLeft size={13} /></button>
          <span className="crystal-page-indicator">Page <strong>1</strong> of 1</span>
          <button className="crystal-nav-btn" title="Next Page"><ChevronRight size={13} /></button>
          <button className="crystal-nav-btn" title="Last Page"><SkipForward size={13} /></button>
        </div>

        {/* Zoom Level Picker */}
        <div className="crystal-zoom-picker">
          <ZoomIn size={14} color="#94a3b8" />
          <select 
            className="crystal-select"
            value={zoomLevel}
            onChange={(e) => setZoomLevel(Number(e.target.value))}
          >
            <option value={50}>50% Zoom</option>
            <option value={75}>75% Zoom</option>
            <option value={100}>100% Zoom (1:1)</option>
            <option value={125}>125% Zoom</option>
            <option value={150}>150% Zoom</option>
          </select>
        </div>

        {/* Parameter Panel Toggle */}
        <button 
          className={`crystal-btn ${showParameters ? 'active' : ''}`}
          onClick={() => setShowParameters(!showParameters)}
          title="Toggle Crystal Parameters Panel"
        >
          <SlidersHorizontal size={14} />
          <span>Parameters</span>
        </button>

      </div>

      {/* Right: Crystal Export Engine Buttons */}
      <div className="crystal-actions-group">
        <button className="crystal-btn crystal-btn-csv" onClick={handleExportCSV}>
          <FileSpreadsheet size={14} />
          <span>Excel / CSV</span>
        </button>

        <button className="crystal-btn crystal-btn-pdf" onClick={handleExportPDF}>
          <FileText size={14} />
          <span>Export PDF</span>
        </button>

        <button className="crystal-btn crystal-btn-print" onClick={triggerCrystalPrint}>
          <Printer size={14} />
          <span>Print</span>
        </button>
      </div>

    </div>
  );
};
