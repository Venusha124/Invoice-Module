import React, { useState } from 'react';
import { InvoiceProvider } from './context/InvoiceContext';
import { useInvoices } from './context/useInvoices';
import { StudioHeader } from './components/StudioHeader';
import { CrystalToolbar } from './components/CrystalToolbar';
import { CrystalParameterPanel } from './components/CrystalParameterPanel';
import { PaperInvoiceDocument } from './components/PaperInvoiceDocument';
import { PackingListView } from './components/PackingListView';
import { ExportReportView } from './components/ExportReportView';
import { Toast } from './components/Toast';

export function StudioAppContent() {
  const { activeModule } = useInvoices();
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showParameters, setShowParameters] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-studio)' }}>
      
      {/* Top Studio Header */}
      <StudioHeader />

      {/* SAP Crystal Reports Toolbar */}
      <CrystalToolbar 
        zoomLevel={zoomLevel} 
        setZoomLevel={setZoomLevel}
        showParameters={showParameters}
        setShowParameters={setShowParameters}
      />

      {/* Collapsible Crystal Parameter Filter Drawer */}
      {showParameters && (
        <CrystalParameterPanel onClose={() => setShowParameters(false)} />
      )}

      {/* Main Canvas Wrapper */}
      <main className="canvas-wrapper">
        <div style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s ease', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }}>
          
          {/* Show All Reports Suite (ALL 3 REPORTS VISIBLE AT ONCE) */}
          {activeModule === 'All Reports Suite' && (
            <>
              {/* 1. Commercial Invoice */}
              <div style={{ width: '100%', maxWidth: '900px' }}>
                <PaperInvoiceDocument />
              </div>

              {/* 2. Export Packing List */}
              <div style={{ width: '100%', maxWidth: '900px', pageBreakBefore: 'always' }}>
                <PackingListView />
              </div>

              {/* 3. Export Summary Report */}
              <div style={{ width: '100%', maxWidth: '900px', pageBreakBefore: 'always' }}>
                <ExportReportView />
              </div>
            </>
          )}

          {/* Individual Document Views */}
          {activeModule === 'Invoice Module' && <PaperInvoiceDocument />}
          {activeModule === 'Packing List' && <PackingListView />}
          {activeModule === 'Export Report' && <ExportReportView />}

        </div>
      </main>

      {/* Notification Toast */}
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <InvoiceProvider>
      <StudioAppContent />
    </InvoiceProvider>
  );
}
