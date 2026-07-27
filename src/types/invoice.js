// Currency formatting helper
export const formatCurrency = (amount = 0, currency = 'AED') => {
  return new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Calculate single line item amount considering exchange rate
export const calculateLineItemAmount = (item) => {
  const qty = Number(item.quantity) || 0;
  const rate = Number(item.rate) || 0;
  const exRate = Number(item.exRate) || 1;
  const taxRate = Number(item.tax) || 0;
  
  const baseAmount = qty * rate * exRate;
  const taxAmount = (baseAmount * taxRate) / 100;
  return baseAmount + taxAmount;
};

// Calculate totals across all items
export const calculateExportTotals = (items = []) => {
  const totalAmount = items.reduce((sum, item) => sum + calculateLineItemAmount(item), 0);
  const totalQty = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  return { totalAmount, totalQty };
};

// Format date helper YYYY-MM-DD
export const formatDate = (dateString) => {
  if (!dateString) return '';
  return dateString;
};

// Convert number to words for invoice total
export const convertNumberToWords = (num, currency = 'AED') => {
  if (num === 0) return `ZERO ${currency} ONLY`;

  const a = [
    '', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN',
    'ELEVEN', 'TWELVE', 'THIRTEEN', 'FOURTEEN', 'FIFTEEN', 'SIXTEEN', 'SEVENTEEN', 'EIGHTEEN', 'NINETEEN'
  ];
  const b = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];

  function inWords(n) {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
    if (n < 1000) return a[Math.floor(n / 100)] + ' HUNDRED' + (n % 100 ? ' AND ' + inWords(n % 100) : '');
    if (n < 1000000) return inWords(Math.floor(n / 1000)) + ' THOUSAND' + (n % 1000 ? (n % 1000 < 100 ? ' AND ' : ' ') + inWords(n % 1000) : '');
    if (n < 1000000000) return inWords(Math.floor(n / 1000000)) + ' MILLION' + (n % 1000000 ? ' ' + inWords(n % 1000000) : '');
    return n.toString();
  }

  const integerPart = Math.floor(num);
  const decimalPart = Math.round((num - integerPart) * 100);

  let words = inWords(integerPart);

  let currencyName = 'DIRHAMS';
  if (currency === 'USD') currencyName = 'DOLLARS';
  else if (currency === 'EUR') currencyName = 'EUROS';
  else if (currency === 'GBP') currencyName = 'POUNDS';
  else if (currency === 'LKR') currencyName = 'RUPEES';

  if (decimalPart > 0) {
    words += ` AND ${inWords(decimalPart)} CENTS`;
  }

  return `${words} ${currencyName} ONLY`.toUpperCase();
};
