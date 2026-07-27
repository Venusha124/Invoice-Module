import React from 'react';
import { useInvoices } from '../context/useInvoices';
import { calculateLineItemAmount, formatCurrency, calculateExportTotals } from '../types/invoice';

export const ExportReportView = () => {
  const { invoiceData, updateInvoiceMeta, updateLineItem, footer } = useInvoices();
  const { company, meta, items } = invoiceData;
  const totals = calculateExportTotals(items);

  return (
    <div className="paper-sheet">
      
      {/* 1. TAPROVIA Company Header Box (CENTER ALIGNED IN THE MIDDLE) */}
      <div className="doc-company-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          {/* Official TAPROVIA Circular Logo Image */}
          <img src="/logo.png" alt="TAPROVIA GLOBAL EXPORTS Logo" style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '0.5rem' }} />

          <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#0f172a', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {company.name}
          </h2>
          <div style={{ fontSize: '0.78125rem', fontWeight: 700, color: '#0284c7', fontStyle: 'italic', marginBottom: '0.375rem' }}>
            {company.tagline}
          </div>

          <div style={{ fontSize: '0.71875rem', color: '#334155', lineHeight: '1.4' }}>
            <div style={{ fontWeight: 600 }}>{company.address}</div>
            <div style={{ fontSize: '0.6875rem', marginTop: '0.125rem' }}>
              <span style={{ fontWeight: 700, color: '#dc2626' }}>TEL :</span> {company.tel} | {' '}
              <span style={{ fontWeight: 700, color: '#dc2626' }}>EMAIL :</span> {company.email} | {' '}
              <span style={{ fontWeight: 700, color: '#0284c7' }}>WEB :</span> {company.web}
            </div>
          </div>

        </div>
        <div className="company-badge-number">{company.badgeNumber}</div>
      </div>

      {/* 2. Document Title */}
      <h1 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 900, letterSpacing: '0.08em', color: '#000000', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
        EXPORT SUMMARY REPORT
      </h1>

      {/* 3. Financial Cost Breakdown Table */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div className="section-bar-header">
          EXPORT FINANCIAL COST BREAKDOWN:
        </div>

        <table className="items-table">
          <thead>
            <tr>
              <th style={{ width: '40%' }}>EXPORT ITEM / CHARGE</th>
              <th style={{ textAlign: 'center', width: '10%' }}>QTY</th>
              <th style={{ textAlign: 'right', width: '15%' }}>BASE RATE</th>
              <th style={{ textAlign: 'center', width: '10%' }}>CUR</th>
              <th style={{ textAlign: 'right', width: '10%' }}>EX-RATE</th>
              <th style={{ textAlign: 'right', width: '15%' }}>NET VALUE ({meta.currency})</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const lineAmount = calculateLineItemAmount(item);
              return (
                <tr key={item.id}>
                  <td>
                    <input 
                      type="text" 
                      value={item.description} 
                      onChange={(e) => updateLineItem(item.id, 'description', e.target.value)} 
                      className="table-input" 
                      style={{ fontWeight: 700, color: '#0f172a' }}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      value={item.quantity} 
                      onChange={(e) => updateLineItem(item.id, 'quantity', Number(e.target.value))} 
                      className="table-input" 
                      style={{ textAlign: 'center', fontFamily: 'var(--font-mono)' }}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.01" 
                      value={item.rate} 
                      onChange={(e) => updateLineItem(item.id, 'rate', Number(e.target.value))} 
                      className="table-input" 
                      style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      value={item.currency} 
                      onChange={(e) => updateLineItem(item.id, 'currency', e.target.value)} 
                      className="table-input" 
                      style={{ textAlign: 'center' }}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.01" 
                      value={item.exRate} 
                      onChange={(e) => updateLineItem(item.id, 'exRate', Number(e.target.value))} 
                      className="table-input" 
                      style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}
                    />
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
                    {formatCurrency(lineAmount, meta.currency)}
                  </td>
                </tr>
              );
            })}
            <tr style={{ background: '#f8fafc', borderTop: '2px solid #1e293b', borderBottom: '2px double #1e293b', fontWeight: 900 }}>
              <td colSpan={5} style={{ textAlign: 'right', fontSize: '0.8125rem' }}>TOTAL EXPORT SHIPMENT VALUE:</td>
              <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', color: '#0284c7' }}>
                {formatCurrency(totals.totalAmount, meta.currency)} {meta.currency}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 4. Carrier & Logistics Route Summary Grid */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div className="section-bar-header">
          CARRIER & LOGISTICS ROUTE SUMMARY:
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '0.75rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '4px', fontSize: '0.75rem' }}>
          <div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>SHIPPER:</strong>
              <input type="text" value={meta.shipper} onChange={(e) => updateInvoiceMeta('shipper', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>CONSIGNEE:</strong>
              <input type="text" value={meta.customerName} onChange={(e) => updateInvoiceMeta('customerName', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>MBL NUMBER:</strong>
              <input type="text" value={meta.mblNumber} onChange={(e) => updateInvoiceMeta('mblNumber', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <strong>JOB NO:</strong>
              <input type="text" value={meta.jobNo} onChange={(e) => updateInvoiceMeta('jobNo', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
          </div>
          <div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>POL:</strong>
              <input type="text" value={meta.pol} onChange={(e) => updateInvoiceMeta('pol', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>POD:</strong>
              <input type="text" value={meta.pod} onChange={(e) => updateInvoiceMeta('pod', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ marginBottom: '0.375rem', display: 'flex', alignItems: 'center' }}>
              <strong>ETD POL:</strong>
              <input type="text" value={meta.etdPol} onChange={(e) => updateInvoiceMeta('etdPol', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <strong>ETA FINAL DEST:</strong>
              <input type="text" value={meta.etaFinalDest} onChange={(e) => updateInvoiceMeta('etaFinalDest', e.target.value)} className="meta-value-input" style={{ marginLeft: '0.375rem', fontWeight: 600 }} />
            </div>
          </div>
        </div>
      </div>

      {/* 5. Signature Block */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '2rem', marginBottom: '1.5rem', gap: '1rem' }}>
        <div className="footer-text-muted" style={{ maxWidth: '480px' }}>
          <div>EXPORT SUMMARY REPORT GENERATED AUTOMATICALLY BY TAPROVIA LOGISTICS SYSTEM.</div>
          <div>CONFIRMED VALID FOR CUSTOMS CLEARANCE & FINANCIAL AUDIT.</div>
        </div>

        <div style={{ textAlign: 'center', minWidth: '220px' }}>
          <div style={{ borderBottom: '1.5px dotted #334155', width: '100%', marginBottom: '0.375rem' }} />
          <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#000000', letterSpacing: '0.05em' }}>
            LOGISTICS CONTROLLER
          </div>
        </div>
      </div>

      {/* 6. System Document Footer Line */}
      <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.625rem', color: '#94a3b8', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
        <div>PRINTED BY : {footer?.printedBy || 'BHASHARA'}</div>
        <div>DATE / TIME : {footer?.dateTime || '04 JUL 2026 / 10:47:45'}</div>
        <div>{footer?.copyright || '© TAPROVIA EXPORT'}</div>
        <div>PAGE : 1 OF 1</div>
      </div>

    </div>
  );
};
