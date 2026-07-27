import React from 'react';
import { useInvoices } from '../context/useInvoices';
import { 
  calculateLineItemAmount, 
  formatCurrency, 
  calculateExportTotals, 
  convertNumberToWords 
} from '../types/invoice';
import { Check, Anchor } from 'lucide-react';

export const PaperInvoiceDocument = () => {
  const { 
    invoiceData, 
    updateCompany, 
    updateMetaField, 
    updateLineItem, 
    removeLineItem 
  } = useInvoices();

  const { company, meta, items, containerDetails, paymentInstructions, inquiries, footer } = invoiceData;
  const totals = calculateExportTotals(items);
  const amountInWords = convertNumberToWords(totals.totalAmount, meta.currency || 'AED');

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
      <h1 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 900, letterSpacing: '0.08em', color: '#000000', marginBottom: '1.25rem', textTransform: 'uppercase' }}>
        INVOICE
      </h1>

      {/* 3. Two-Column Metadata Box */}
      <div className="export-meta-grid">
        
        {/* Left Column */}
        <div className="meta-column">
          <div className="meta-row" style={{ alignItems: 'flex-start' }}>
            <span className="meta-label">CUSTOMER:</span>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                value={meta.customerName}
                onChange={(e) => updateMetaField('customerName', e.target.value)}
                className="meta-value-input"
                style={{ fontWeight: 800 }}
              />
              <textarea
                value={meta.customerAddress}
                onChange={(e) => updateMetaField('customerAddress', e.target.value)}
                className="meta-value-input"
                rows={2}
                style={{ fontSize: '0.71875rem', resize: 'vertical' }}
              />
            </div>
          </div>

          <div className="meta-row">
            <span className="meta-label">PO NUMBER</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.poNumber}
              onChange={(e) => updateMetaField('poNumber', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">B/L NUMBER</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.blNumber}
              onChange={(e) => updateMetaField('blNumber', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">MBL NUMBER</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.mblNumber}
              onChange={(e) => updateMetaField('mblNumber', e.target.value)}
              className="meta-value-input"
              style={{ fontWeight: 700 }}
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">NO OF PKGS</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.noOfPkgs}
              onChange={(e) => updateMetaField('noOfPkgs', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">WEIGHT</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.weight}
              onChange={(e) => updateMetaField('weight', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">VOLUME</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.volume}
              onChange={(e) => updateMetaField('volume', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">NO OF CNTR</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.noOfCntr}
              onChange={(e) => updateMetaField('noOfCntr', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">CURRENCY</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.currency}
              onChange={(e) => updateMetaField('currency', e.target.value)}
              className="meta-value-input"
              style={{ fontWeight: 800 }}
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">REMARKS</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.remarks}
              onChange={(e) => updateMetaField('remarks', e.target.value)}
              className="meta-value-input"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="meta-column">
          <div className="meta-row">
            <span className="meta-label">INVOICE #</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.invoiceNo}
              onChange={(e) => updateMetaField('invoiceNo', e.target.value)}
              className="meta-value-input"
              style={{ fontWeight: 800 }}
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">DATE</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.date}
              onChange={(e) => updateMetaField('date', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">YOUR REF #</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.yourRefNo}
              onChange={(e) => updateMetaField('yourRefNo', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">TERM</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.term}
              onChange={(e) => updateMetaField('term', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">JOB NO</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.jobNo}
              onChange={(e) => updateMetaField('jobNo', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">VESSEL / VOYAGE</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.vesselVoyage}
              onChange={(e) => updateMetaField('vesselVoyage', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">POL</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.pol}
              onChange={(e) => updateMetaField('pol', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">ETD POL</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.etdPol}
              onChange={(e) => updateMetaField('etdPol', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">SOB DATE</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.sobDate}
              onChange={(e) => updateMetaField('sobDate', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">POD</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.pod}
              onChange={(e) => updateMetaField('pod', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">FINAL DEST</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.finalDest}
              onChange={(e) => updateMetaField('finalDest', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">ETA FINAL DEST</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.etaFinalDest}
              onChange={(e) => updateMetaField('etaFinalDest', e.target.value)}
              className="meta-value-input"
            />
          </div>

          <div className="meta-row">
            <span className="meta-label">SHIPPER</span>
            <span style={{ fontWeight: 700 }}>:</span>
            <input
              type="text"
              value={meta.shipper}
              onChange={(e) => updateMetaField('shipper', e.target.value)}
              className="meta-value-input"
            />
          </div>

          {/* Blue check badge */}
          <div className="blue-check-badge">
            <Check size={13} strokeWidth={3} />
          </div>

        </div>

      </div>

      {/* 4. Itemized Table */}
      <table className="items-table">
        <thead>
          <tr>
            <th style={{ textAlign: 'left', width: '38%' }}>DESCRIPTION</th>
            <th style={{ textAlign: 'center', width: '8%' }}>QTY</th>
            <th style={{ textAlign: 'center', width: '10%' }}>UNIT</th>
            <th style={{ textAlign: 'right', width: '12%' }}>RATE</th>
            <th style={{ textAlign: 'center', width: '8%' }}>CUR</th>
            <th style={{ textAlign: 'right', width: '10%' }}>EX-RATE</th>
            <th style={{ textAlign: 'center', width: '8%' }}>TAX%</th>
            <th style={{ textAlign: 'right', width: '14%' }}>AMOUNT</th>
            <th className="no-print" style={{ width: '2%', textAlign: 'center' }}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const lineAmount = calculateLineItemAmount(item);

            return (
              <tr key={item.id}>
                
                {/* Description */}
                <td>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateLineItem(item.id, 'description', e.target.value)}
                    className="table-input"
                    style={{ fontWeight: 700 }}
                  />
                </td>

                {/* Qty */}
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateLineItem(item.id, 'quantity', e.target.value)}
                    className="table-input"
                    style={{ textAlign: 'center' }}
                  />
                </td>

                {/* Unit */}
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="text"
                    value={item.unit}
                    onChange={(e) => updateLineItem(item.id, 'unit', e.target.value)}
                    className="table-input"
                    style={{ textAlign: 'center' }}
                  />
                </td>

                {/* Rate */}
                <td style={{ textAlign: 'right' }}>
                  <input
                    type="number"
                    step="0.01"
                    value={item.rate}
                    onChange={(e) => updateLineItem(item.id, 'rate', e.target.value)}
                    className="table-input"
                    style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}
                  />
                </td>

                {/* Cur */}
                <td style={{ textAlign: 'center' }}>
                  <input
                    type="text"
                    value={item.currency}
                    onChange={(e) => updateLineItem(item.id, 'currency', e.target.value)}
                    className="table-input"
                    style={{ textAlign: 'center' }}
                  />
                </td>

                {/* Ex-Rate */}
                <td style={{ textAlign: 'right' }}>
                  <input
                    type="number"
                    step="0.01"
                    value={item.exRate}
                    onChange={(e) => updateLineItem(item.id, 'exRate', e.target.value)}
                    className="table-input"
                    style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}
                  />
                </td>

                {/* Tax% */}
                <td style={{ textAlign: 'center', fontSize: '0.75rem' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                    <input
                      type="number"
                      value={item.tax}
                      onChange={(e) => updateLineItem(item.id, 'tax', e.target.value)}
                      className="table-input"
                      style={{ textAlign: 'center', width: '30px' }}
                    />
                    <span>%</span>
                  </div>
                </td>

                {/* Amount */}
                <td style={{ textAlign: 'right', fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
                  {formatCurrency(lineAmount, meta.currency)}
                </td>

                {/* Action Delete */}
                <td className="no-print" style={{ textAlign: 'center' }}>
                  <button
                    onClick={() => removeLineItem(item.id)}
                    style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 'bold' }}
                    title="Remove Item"
                  >
                    ×
                  </button>
                </td>

              </tr>
            );
          })}
        </tbody>
      </table>

      {/* 5. Amount in Words & Totals Summary Block */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', gap: '1rem' }}>
        
        {/* Left: Amount in Words */}
        <div style={{ flex: 1, paddingTop: '0.25rem' }}>
          <div style={{ fontSize: '0.8125rem', fontWeight: 900, color: '#0f172a', lineHeight: '1.4', maxWidth: '440px' }}>
            {amountInWords}
          </div>
        </div>

        {/* Right: Sub Total & Total AED */}
        <div style={{ minWidth: '240px', fontSize: '0.8125rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.25rem', borderBottom: '1px solid #cbd5e1' }}>
            <span style={{ fontWeight: 800, color: '#0f172a' }}>SUB TOTAL</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
              {formatCurrency(totals.totalAmount, meta.currency)}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.375rem', marginTop: '0.25rem', borderBottom: '3px double #000000', fontWeight: 900, fontSize: '0.9375rem' }}>
            <span style={{ color: '#000000' }}>TOTAL {meta.currency || 'AED'}</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: '#000000' }}>
              {formatCurrency(totals.totalAmount, meta.currency)}
            </span>
          </div>
        </div>

      </div>

      {/* 6. Container Details Section */}
      <div style={{ marginBottom: '1rem' }}>
        <div className="section-bar-header">
          CONTAINER DETAILS:
        </div>
        <div style={{ fontSize: '0.75rem', color: '#1e293b', fontWeight: 700, padding: '0.25rem 0.5rem', fontFamily: 'var(--font-mono)' }}>
          {containerDetails}
        </div>
      </div>

      {/* 7. Payment Instructions Section */}
      <div style={{ marginBottom: '1rem' }}>
        <div className="section-bar-header">
          PAYMENT INSTRUCTIONS:
        </div>
        <div style={{ fontSize: '0.71875rem', color: '#1e293b', padding: '0.25rem 0.5rem', lineHeight: '1.5' }}>
          <div><strong>BENEFICIARY NAME :</strong> {paymentInstructions.beneficiaryName}</div>
          <div><strong>BANK NAME :</strong> {paymentInstructions.bankName}</div>
          <div><strong>ACCOUNT NO :</strong> {paymentInstructions.accountNo}</div>
          <div><strong>SWIFT / IBAN :</strong> {paymentInstructions.swiftIban}</div>
          <div><strong>CURRENCY :</strong> {paymentInstructions.currency}</div>
        </div>
      </div>

      {/* 8. For Invoice Inquiries Section */}
      <div style={{ marginBottom: '1.25rem', position: 'relative' }}>
        <div className="section-bar-header">
          FOR INVOICE INQUIRIES:
        </div>
        <div style={{ fontSize: '0.71875rem', color: '#1e293b', padding: '0.25rem 0.5rem', lineHeight: '1.5' }}>
          <div><strong style={{ color: '#0284c7' }}>TELEPHONE :</strong> {inquiries.telephone}</div>
          <div><strong style={{ color: '#0284c7' }}>EMAIL :</strong> {inquiries.email}</div>
        </div>

        {/* Badge 3 on bottom right */}
        <div className="company-badge-number" style={{ right: '0.5rem', top: 'calc(50% + 10px)' }}>
          {inquiries.badgeNumber}
        </div>
      </div>

      {/* 9. Terms & Authorised Signature Block */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1.5rem', marginBottom: '1.5rem', gap: '1rem' }}>
        
        {/* Left Terms */}
        <div className="footer-text-muted" style={{ maxWidth: '480px' }}>
          <div style={{ marginBottom: '0.25rem' }}>
            ALL CHEQUES SHOULD BE CROSSED AND MADE PAYABLE TO TAPROVIA GLOBAL EXPORTS
          </div>
          <div>
            YOUR PROMPT SETTLEMENT WILL BE APPRECIATED. IN THE EVENT OF ANY DISCREPANCY, KINDLY NOTIFY OUR ACCOUNTS DEPARTMENT WITHIN 7 DAYS FROM THE INVOICE DATE AND IF NOT AMOUNTS ARE CONSIDERED AS CONFIRMED.
          </div>
        </div>

        {/* Right Signature Line */}
        <div style={{ textAlign: 'center', minWidth: '220px' }}>
          <div style={{ borderBottom: '1.5px dotted #334155', width: '100%', marginBottom: '0.375rem' }} />
          <div style={{ fontSize: '0.75rem', fontWeight: 900, color: '#000000', letterSpacing: '0.05em' }}>
            AUTHORISED SIGNATURE
          </div>
        </div>

      </div>

      {/* 10. System Document Footer Line */}
      <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.625rem', color: '#94a3b8', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
        <div>PRINTED BY : {footer.printedBy}</div>
        <div>DATE / TIME : {footer.dateTime}</div>
        <div>{footer.copyright}</div>
        <div>{footer.pageInfo}</div>
      </div>

    </div>
  );
};
