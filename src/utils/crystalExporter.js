/**
 * Crystal Reports Exporter Utility
 * Provides tabular dataset CSV exports compatible with Crystal Reports / Excel data sources
 * and triggers pixel-perfect PDF printing.
 */

export const exportToCrystalCSV = (reportType, invoiceData) => {
  const { company, meta, items, packingMeta, packingItems } = invoiceData;
  let csvRows = [];

  if (reportType === 'invoice' || reportType === 'Invoice Module') {
    csvRows.push(['CRYSTAL_REPORT', 'RPT_SALINV_01.rpt']);
    csvRows.push(['COMPANY_NAME', company.name]);
    csvRows.push(['INVOICE_NUMBER', meta.invoiceNo]);
    csvRows.push(['DATE', meta.date]);
    csvRows.push(['CUSTOMER_NAME', meta.customerName]);
    csvRows.push(['CURRENCY', meta.currency]);
    csvRows.push(['CONTAINER_DETAILS', invoiceData.containerDetails]);
    csvRows.push([]);
    csvRows.push(['LINE_ID', 'DESCRIPTION', 'QTY', 'UNIT', 'RATE', 'CURRENCY', 'EX_RATE', 'TAX_PERCENT', 'NET_AMOUNT']);

    items.forEach(item => {
      const amt = (item.quantity * item.rate * item.exRate) * (1 + (item.tax || 0) / 100);
      csvRows.push([
        item.id,
        `"${item.description.replace(/"/g, '""')}"`,
        item.quantity,
        item.unit,
        item.rate.toFixed(2),
        item.currency,
        item.exRate.toFixed(2),
        item.tax || 0,
        amt.toFixed(2)
      ]);
    });
  } else if (reportType === 'packing' || reportType === 'Packing List') {
    csvRows.push(['CRYSTAL_REPORT', 'RPT_SALPKL_02.rpt']);
    csvRows.push(['COMPANY_NAME', company.name]);
    csvRows.push(['PACKING_LIST_NO', packingMeta.packingListNo]);
    csvRows.push(['DATE', packingMeta.date]);
    csvRows.push(['CONSIGNEE', packingMeta.consigneeName]);
    csvRows.push(['DESTINATION', packingMeta.finalDestination]);
    csvRows.push(['CONTAINER_NO', packingMeta.containerNo]);
    csvRows.push(['SEAL_NO', packingMeta.sealNo]);
    csvRows.push([]);
    csvRows.push(['ITEM_ID', 'PRODUCT_CODE', 'DESCRIPTION_OF_GOODS', 'UNIT_QTY', 'PACKAGES', 'NET_WEIGHT_KG', 'GROSS_WEIGHT_KG', 'VOL_CBM']);

    packingItems.forEach(item => {
      csvRows.push([
        item.id,
        item.productCode,
        `"${item.description.replace(/"/g, '""')}"`,
        item.unitQty,
        `"${item.packages}"`,
        item.netWeight,
        item.grossWeight,
        item.vol
      ]);
    });
  } else {
    csvRows.push(['CRYSTAL_REPORT', 'RPT_EXPNAV_03.rpt']);
    csvRows.push(['COMPANY_NAME', company.name]);
    csvRows.push(['EXPORT_REPORT_NO', meta.exportReportNo || 'EXP-REP-2026']);
    csvRows.push(['MBL_NUMBER', meta.mblNumber]);
    csvRows.push(['JOB_NO', meta.jobNo]);
    csvRows.push(['VESSEL_VOYAGE', meta.vesselVoyage]);
    csvRows.push([]);
    csvRows.push(['LINE_ID', 'CHARGE_NAME', 'QTY', 'BASE_RATE', 'CURRENCY', 'EX_RATE', 'NET_VALUE_AED']);

    items.forEach(item => {
      const amt = item.quantity * item.rate * item.exRate;
      csvRows.push([
        item.id,
        `"${item.description.replace(/"/g, '""')}"`,
        item.quantity,
        item.rate.toFixed(2),
        item.currency,
        item.exRate.toFixed(2),
        amt.toFixed(2)
      ]);
    });
  }

  const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.map(e => e.join(',')).join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `CrystalReport_${reportType.replace(/\s+/g, '_')}_${Date.now()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const triggerCrystalPrint = () => {
  window.print();
};
