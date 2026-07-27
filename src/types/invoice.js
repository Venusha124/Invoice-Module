// Currency formatting helper
export const formatCurrency = (amount = 0, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Date formatting helper (YYYY-MM-DD to formatted string)
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

// Calculate line item totals
export const calculateLineItemSubtotal = (item) => {
  const qty = Number(item.quantity) || 0;
  const rate = Number(item.rate) || 0;
  return qty * rate;
};

// Calculate full invoice financial summary
export const calculateInvoiceTotals = (items = [], taxRate = 0, discountRate = 0, shippingFee = 0) => {
  const subtotal = items.reduce((acc, item) => {
    return acc + calculateLineItemSubtotal(item);
  }, 0);

  const discountAmount = (subtotal * (Number(discountRate) || 0)) / 100;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * (Number(taxRate) || 0)) / 100;
  const shipping = Number(shippingFee) || 0;
  const grandTotal = taxableAmount + taxAmount + shipping;

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    shipping,
    grandTotal,
  };
};

// Check if an invoice is overdue
export const isInvoiceOverdue = (dueDate, status) => {
  if (status === 'Paid' || status === 'Draft' || status === 'Cancelled') {
    return false;
  }
  if (!dueDate) return false;
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
};

// Generate next invoice ID format INV-YYYY-XXX
export const generateInvoiceId = (existingInvoices = []) => {
  const year = new Date().getFullYear();
  const count = existingInvoices.length + 1;
  const pad = String(count).padStart(3, '0');
  return `INV-${year}-${pad}`;
};

// Status Badge Configuration
export const STATUS_CONFIG = {
  Paid: { label: 'Paid', color: 'emerald', bg: 'var(--bg-emerald-subtle)', text: 'var(--text-emerald)' },
  Pending: { label: 'Pending', color: 'amber', bg: 'var(--bg-amber-subtle)', text: 'var(--text-amber)' },
  Overdue: { label: 'Overdue', color: 'rose', bg: 'var(--bg-rose-subtle)', text: 'var(--text-rose)' },
  Draft: { label: 'Draft', color: 'slate', bg: 'var(--bg-slate-subtle)', text: 'var(--text-slate)' },
  Cancelled: { label: 'Cancelled', color: 'gray', bg: 'var(--bg-gray-subtle)', text: 'var(--text-gray)' },
};
