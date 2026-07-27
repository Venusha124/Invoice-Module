import React from 'react';
import { useInvoices } from '../context/useInvoices';
import { Anchor, Plus, Trash2 } from 'lucide-react';

export const PackingListView = () => {
  const { 
    invoiceData, 
    updatePackingMeta, 
    addPackingItem, 
    updatePackingItem, 
    removePackingItem 
  } = useInvoices();

  const { company, packingMeta, packingItems, footer } = invoiceData;

  const itemsList = packingItems || [];
  const totalUnitQty = itemsList.reduce((acc, i) => acc + (Number(i.unitQty) || 0), 0);
  const totalNetWeight = itemsList.reduce((acc, i) => acc + (Number(i.netWeight) || 0), 0);
  const totalGrossWeight = itemsList.reduce((acc, i) => acc + (Number(i.grossWeight) || 0), 0);
  const totalVolume = itemsList.reduce((acc, i) => acc + (Number(i.vol) || 0), 0);

  return (
    <div className="paper-sheet">
      
      {/* 1. Company Header Banner */}
      <div className="doc-company-header" style={{ justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="company-logo-badge" style={{ margin: '0 0 0.375rem 0', border: 'none', background: 'transparent' }}>
            <img src="/logo.png" alt="TAPROVIA GLOBAL EXPORTS Logo" style={{ width: '65px', height: '65px', objectFit: 'contain' }} />
          </div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0f172a', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            {company.name}
          </h2>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0284c7', fontStyle: 'italic', marginBottom: '0.375rem' }}>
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
      </div>

      {/* 2. Document Title */}
      <h1 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 900, letterSpacing: '0.08em', color: '#000000', marginBottom: '1.25rem', textTransform: 'uppercase' }}>
        PACKING LIST
      </h1>

      {/* 3. Interactive Metadata Grid */}
      <div className="export-meta-grid">
        
        {/* Left Column */}
        <div className="meta-column">
          <div className="meta-row" style={{ alignItems: 'flex-start' }}>
            <span className="meta-label">CONSIGNEE:</span>
            <div style={{ flex: 1 }}>
              <input 
                type="text" 
                value={packingMeta.consigneeName} 
                onChange={(e) => updatePackingMeta('consigneeName', e.target.value)}
                className="meta-value-input"
                style={{ fontWeight: 800 }}
              />
              <input 
                type="text" 
                value={packingMeta.consigneeAddress} 
                onChange={(e) => updatePackingMeta('consigneeAddress', e.target.value)}
                className="meta-value-input"
                style={{ fontSize: '0.71875rem' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.71875rem' }}>
                <input 
                  type="text" 
                  value={packingMeta.consigneeTel} 
                  onChange={(e) => updatePackingMeta('consigneeTel', e.target.value)}
                  className="meta-value-input"
                  style={{ width: '48%' }}
                />
                <input 
                  type="text" 
                  value={packingMeta.consigneeContact} 
                  onChange={(e) => updatePackingMeta('consigneeContact', e.target.value)}
                  className="meta-value-input"
                  style={{ width: '48%' }}
                />
              </div>
            </div>
          </div>

          <div className="meta-row">
            <span className="meta-label">BUYER (IF NOT)</span>
            <span>:</span>
            <input type="text" value={packingMeta.buyerIfNot} onChange={(e) => updatePackingMeta('buyerIfNot', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">DISPATCH METHOD</span>
            <span>:</span>
            <input type="text" value={packingMeta.dispatchMethod} onChange={(e) => updatePackingMeta('dispatchMethod', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">SHIPMENT TYPE</span>
            <span>:</span>
            <input type="text" value={packingMeta.shipmentType} onChange={(e) => updatePackingMeta('shipmentType', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">COUNTRY ORIGIN</span>
            <span>:</span>
            <input type="text" value={packingMeta.countryOrigin} onChange={(e) => updatePackingMeta('countryOrigin', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">FINAL DESTINATION</span>
            <span>:</span>
            <input type="text" value={packingMeta.finalDestination} onChange={(e) => updatePackingMeta('finalDestination', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">REMARKS</span>
            <span>:</span>
            <input type="text" value={packingMeta.remarks} onChange={(e) => updatePackingMeta('remarks', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>
        </div>

        {/* Right Column */}
        <div className="meta-column">
          <div className="meta-row">
            <span className="meta-label">PACKING LIST #</span>
            <span>:</span>
            <input type="text" value={packingMeta.packingListNo} onChange={(e) => updatePackingMeta('packingListNo', e.target.value)} className="meta-value-input" style={{ fontWeight: 800 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">DATE</span>
            <span>:</span>
            <input type="text" value={packingMeta.date} onChange={(e) => updatePackingMeta('date', e.target.value)} className="meta-value-input" />
          </div>

          <div className="meta-row">
            <span className="meta-label">INVOICE #</span>
            <span>:</span>
            <input type="text" value={packingMeta.invoiceNo} onChange={(e) => updatePackingMeta('invoiceNo', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">BILL OF LADING</span>
            <span>:</span>
            <input type="text" value={packingMeta.billOfLading} onChange={(e) => updatePackingMeta('billOfLading', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">BUYER REF</span>
            <span>:</span>
            <input type="text" value={packingMeta.buyerRef} onChange={(e) => updatePackingMeta('buyerRef', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">VESSEL / VOYAGE</span>
            <span>:</span>
            <input type="text" value={packingMeta.vesselVoyage} onChange={(e) => updatePackingMeta('vesselVoyage', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>

          <div className="meta-row">
            <span className="meta-label">POL</span>
            <span>:</span>
            <input type="text" value={packingMeta.pol} onChange={(e) => updatePackingMeta('pol', e.target.value)} className="meta-value-input" />
          </div>

          <div className="meta-row">
            <span className="meta-label">DEPARTURE DATE</span>
            <span>:</span>
            <input type="text" value={packingMeta.departureDate} onChange={(e) => updatePackingMeta('departureDate', e.target.value)} className="meta-value-input" />
          </div>

          <div className="meta-row">
            <span className="meta-label">POD / FINAL DEST</span>
            <span>:</span>
            <input type="text" value={packingMeta.podFinalDest} onChange={(e) => updatePackingMeta('podFinalDest', e.target.value)} className="meta-value-input" />
          </div>

          <div className="meta-row">
            <span className="meta-label">SHIPPER</span>
            <span>:</span>
            <input type="text" value={packingMeta.shipper} onChange={(e) => updatePackingMeta('shipper', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
          </div>
        </div>

      </div>

      {/* 4. Interactive Itemized Table */}
      <table className="items-table">
        <thead>
          <tr>
            <th style={{ textAlign: 'left', width: '16%' }}>PRODUCT CODE</th>
            <th style={{ textAlign: 'left', width: '34%' }}>DESCRIPTION OF GOODS</th>
            <th style={{ textAlign: 'center', width: '10%' }}>UNIT QTY</th>
            <th style={{ textAlign: 'center', width: '12%' }}>PACKAGES</th>
            <th style={{ textAlign: 'right', width: '11%' }}>NET WT (KG)</th>
            <th style={{ textAlign: 'right', width: '11%' }}>GROSS WT (KG)</th>
            <th style={{ textAlign: 'right', width: '9%' }}>VOL (M³)</th>
            <th className="no-print" style={{ width: '3%' }}></th>
          </tr>
        </thead>
        <tbody>
          {itemsList.map((item) => (
            <tr key={item.id}>
              <td>
                <input 
                  type="text" 
                  value={item.productCode} 
                  onChange={(e) => updatePackingItem(item.id, 'productCode', e.target.value)} 
                  className="table-input" 
                  style={{ fontWeight: 800, fontFamily: 'var(--font-mono)' }}
                />
              </td>
              <td>
                <input 
                  type="text" 
                  value={item.description} 
                  onChange={(e) => updatePackingItem(item.id, 'description', e.target.value)} 
                  className="table-input" 
                  style={{ fontWeight: 700, color: '#0f172a' }}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  value={item.unitQty} 
                  onChange={(e) => updatePackingItem(item.id, 'unitQty', Number(e.target.value))} 
                  className="table-input" 
                  style={{ textAlign: 'center', fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                />
              </td>
              <td>
                <input 
                  type="text" 
                  value={item.packages} 
                  onChange={(e) => updatePackingItem(item.id, 'packages', e.target.value)} 
                  className="table-input" 
                  style={{ textAlign: 'center', fontWeight: 700 }}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  value={item.netWeight} 
                  onChange={(e) => updatePackingItem(item.id, 'netWeight', Number(e.target.value))} 
                  className="table-input" 
                  style={{ textAlign: 'right', fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  value={item.grossWeight} 
                  onChange={(e) => updatePackingItem(item.id, 'grossWeight', Number(e.target.value))} 
                  className="table-input" 
                  style={{ textAlign: 'right', fontWeight: 800, fontFamily: 'var(--font-mono)' }}
                />
              </td>
              <td>
                <input 
                  type="number" 
                  step="0.01"
                  value={item.vol} 
                  onChange={(e) => updatePackingItem(item.id, 'vol', Number(e.target.value))} 
                  className="table-input" 
                  style={{ textAlign: 'right', fontWeight: 700, fontFamily: 'var(--font-mono)' }}
                />
              </td>
              <td className="no-print" style={{ textAlign: 'center' }}>
                <button 
                  onClick={() => removePackingItem(item.id)} 
                  style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                >
                  <Trash2 size={13} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Item Button */}
      <div className="no-print" style={{ marginBottom: '1rem' }}>
        <button 
          onClick={addPackingItem} 
          className="btn-header" 
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem' }}
        >
          <Plus size={14} />
          <span>Add Cargo Item</span>
        </button>
      </div>

      {/* 5. Totals & Spelled-Out Summary */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', gap: '1rem' }}>
        <div style={{ flex: 1, paddingTop: '0.25rem' }}>
          <textarea 
            value={packingMeta.summaryText}
            onChange={(e) => updatePackingMeta('summaryText', e.target.value)}
            className="meta-value-input"
            rows={2}
            style={{ fontSize: '0.8125rem', fontWeight: 900, color: '#0f172a', maxWidth: '420px', textTransform: 'uppercase' }}
          />
        </div>

        <div style={{ minWidth: '260px', fontSize: '0.8125rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.25rem' }}>
            <span style={{ fontWeight: 800, color: '#0f172a' }}>TOTAL UNIT QTY:</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{totalUnitQty.toLocaleString()}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.25rem' }}>
            <span style={{ fontWeight: 800, color: '#0f172a' }}>TOTAL NET WEIGHT:</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{totalNetWeight.toLocaleString()} KG</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.25rem' }}>
            <span style={{ fontWeight: 800, color: '#0f172a' }}>TOTAL GROSS WEIGHT:</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 800 }}>{totalGrossWeight.toLocaleString()} KG</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.375rem', marginTop: '0.25rem', borderTop: '2px solid #000', borderBottom: '3px double #000', fontWeight: 900, fontSize: '0.9375rem' }}>
            <span style={{ color: '#000000' }}>TOTAL VOLUME:</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: '#000000' }}><u>{totalVolume.toFixed(2)} m³</u></span>
          </div>
        </div>
      </div>

      {/* 6. Container & Packing Info */}
      <div style={{ marginBottom: '1rem' }}>
        <div className="section-bar-header">CONTAINER & PACKING INFORMATION:</div>
        <div style={{ fontSize: '0.71875rem', color: '#1e293b', padding: '0.25rem 0.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <input type="text" value={packingMeta.containerNo} onChange={(e) => updatePackingMeta('containerNo', e.target.value)} className="meta-value-input" style={{ fontWeight: 700, width: '30%' }} />
            <input type="text" value={packingMeta.sealNo} onChange={(e) => updatePackingMeta('sealNo', e.target.value)} className="meta-value-input" style={{ fontWeight: 700, width: '30%' }} />
            <input type="text" value={packingMeta.containerType} onChange={(e) => updatePackingMeta('containerType', e.target.value)} className="meta-value-input" style={{ fontWeight: 700, width: '38%' }} />
          </div>
          <input type="text" value={packingMeta.packingDescription} onChange={(e) => updatePackingMeta('packingDescription', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
        </div>
      </div>

      {/* 7. Shipping Marks & Instructions */}
      <div style={{ marginBottom: '1rem' }}>
        <div className="section-bar-header">SHIPPING MARKS & SPECIAL INSTRUCTIONS:</div>
        <div style={{ fontSize: '0.71875rem', color: '#1e293b', padding: '0.25rem 0.5rem' }}>
          <input type="text" value={packingMeta.shippingMarks} onChange={(e) => updatePackingMeta('shippingMarks', e.target.value)} className="meta-value-input" style={{ fontWeight: 800, marginBottom: '0.25rem' }} />
          <input type="text" value={packingMeta.specialInstructions} onChange={(e) => updatePackingMeta('specialInstructions', e.target.value)} className="meta-value-input" style={{ fontWeight: 700 }} />
        </div>
      </div>

      {/* 8. Inquiries */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div className="section-bar-header">FOR PACKING LIST INQUIRIES:</div>
        <div style={{ fontSize: '0.71875rem', color: '#1e293b', padding: '0.25rem 0.5rem' }}>
          <div><strong>TELEPHONE :</strong> {company.tel} | <strong>EMAIL :</strong> {company.email}</div>
        </div>
      </div>

      {/* 9. Terms & Signature */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1.5rem', marginBottom: '1.5rem', gap: '1rem' }}>
        <div className="footer-text-muted" style={{ maxWidth: '480px' }}>
          <div>WE HEREBY CERTIFY THAT THE GOODS SPECIFIED IN THIS PACKING LIST ARE PROPERLY PACKED, MARKED AND INSPECTED FOR EXPORT.</div>
        </div>
        <div style={{ textAlign: 'center', minWidth: '220px' }}>
          <div style={{ borderBottom: '1.5px dotted #334155', width: '100%', marginBottom: '0.375rem' }} />
          <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#000000', letterSpacing: '0.05em' }}>
            AUTHORISED SIGNATURE
          </div>
        </div>
      </div>

      {/* 10. System Document Footer */}
      <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.625rem', color: '#94a3b8', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
        <div>PRINTED BY : {footer.printedBy}</div>
        <div>DATE / TIME : {footer.dateTime}</div>
        <div>{footer.copyright}</div>
        <div>PAGE : 1 OF 1</div>
      </div>

    </div>
  );
};
