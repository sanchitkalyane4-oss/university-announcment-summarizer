import { CategoryBudget, CategoryDefinition, PaymentMethod, Transaction } from '../types/ledger';

export const PAYMENT_METHODS: PaymentMethod[] = [
  'Credit Card',
  'Debit Card',
  'Bank Transfer',
  'Digital Wallet',
  'Cash',
];

export const DEFAULT_CATEGORIES: CategoryDefinition[] = [
  { name: 'Housing', type: 'expense', color: '#1E293B' },
  { name: 'Groceries', type: 'expense', color: '#2563EB' },
  { name: 'Dining', type: 'expense', color: '#475569' },
  { name: 'Transport', type: 'expense', color: '#0284C7' },
  { name: 'Utilities', type: 'expense', color: '#64748B' },
  { name: 'Software', type: 'expense', color: '#4F46E5' },
  { name: 'Health', type: 'expense', color: '#0D9488' },
  { name: 'Education', type: 'expense', color: '#0369A1' },
  { name: 'Salary', type: 'income', color: '#16A34A' },
  { name: 'Freelance', type: 'income', color: '#15803D' },
  { name: 'Investments', type: 'income', color: '#059669' },
];

export const DEFAULT_BUDGETS: CategoryBudget[] = [
  { category: 'Housing', monthlyLimit: 1500 },
  { category: 'Groceries', monthlyLimit: 550 },
  { category: 'Dining', monthlyLimit: 280 },
  { category: 'Transport', monthlyLimit: 220 },
  { category: 'Utilities', monthlyLimit: 200 },
  { category: 'Software', monthlyLimit: 120 },
  { category: 'Health', monthlyLimit: 180 },
  { category: 'Education', monthlyLimit: 150 },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-101',
    title: 'Monthly Salary Deposit',
    amount: 4650.0,
    type: 'income',
    category: 'Salary',
    date: '2026-12-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Direct payroll deposit for December',
    createdAt: '2026-12-01T08:30:00Z',
  },
  {
    id: 'tx-102',
    title: 'Maple Street Apartment Rent',
    amount: 1450.0,
    type: 'expense',
    category: 'Housing',
    date: '2026-12-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Monthly lease payment',
    createdAt: '2026-12-01T09:00:00Z',
  },
  {
    id: 'tx-103',
    title: 'Fresh Market Weekly Groceries',
    amount: 148.65,
    type: 'expense',
    category: 'Groceries',
    date: '2026-12-02',
    paymentMethod: 'Credit Card',
    notes: 'Produce, oats, dairy, and pantry staples',
    createdAt: '2026-12-02T17:45:00Z',
  },
  {
    id: 'tx-104',
    title: 'City Metro Monthly Pass',
    amount: 96.0,
    type: 'expense',
    category: 'Transport',
    date: '2026-12-02',
    paymentMethod: 'Debit Card',
    notes: 'Unlimited commuter rail and bus pass',
    createdAt: '2026-12-02T08:15:00Z',
  },
  {
    id: 'tx-105',
    title: 'Fiber Internet & Electric',
    amount: 164.4,
    type: 'expense',
    category: 'Utilities',
    date: '2026-12-03',
    paymentMethod: 'Bank Transfer',
    notes: 'Combined monthly fiber and utility billing',
    createdAt: '2026-12-03T10:12:00Z',
  },
  {
    id: 'tx-106',
    title: 'UI Design Sprint Invoice',
    amount: 820.0,
    type: 'income',
    category: 'Freelance',
    date: '2026-12-03',
    paymentMethod: 'Bank Transfer',
    notes: 'Client milestone delivery for mobile checkout prototype',
    createdAt: '2026-12-03T15:20:00Z',
  },
  {
    id: 'tx-107',
    title: 'Harbor Coffee & Lunch',
    amount: 34.8,
    type: 'expense',
    category: 'Dining',
    date: '2026-12-03',
    paymentMethod: 'Digital Wallet',
    notes: 'Working lunch with project teammates',
    createdAt: '2026-12-03T13:10:00Z',
  },
  {
    id: 'tx-108',
    title: 'Cloud Storage & Dev Tools',
    amount: 42.0,
    type: 'expense',
    category: 'Software',
    date: '2026-12-04',
    paymentMethod: 'Credit Card',
    notes: 'Monthly subscriptions for code hosting and backups',
    createdAt: '2026-12-04T07:05:00Z',
  },
  {
    id: 'tx-109',
    title: 'Neighborhood Pharmacy',
    amount: 58.25,
    type: 'expense',
    category: 'Health',
    date: '2026-12-04',
    paymentMethod: 'Debit Card',
    notes: 'Vitamins and prescription refill',
    createdAt: '2026-12-04T09:40:00Z',
  },
  {
    id: 'tx-110',
    title: 'Organic Co-op Restock',
    amount: 112.9,
    type: 'expense',
    category: 'Groceries',
    date: '2026-12-04',
    paymentMethod: 'Credit Card',
    notes: 'Fresh vegetables, coffee beans, and olive oil',
    createdAt: '2026-12-04T11:22:00Z',
  },
  {
    id: 'tx-111',
    title: 'Bistro Dinner',
    amount: 76.5,
    type: 'expense',
    category: 'Dining',
    date: '2026-12-04',
    paymentMethod: 'Credit Card',
    notes: 'Friday evening dinner',
    createdAt: '2026-12-04T19:30:00Z',
  },
  {
    id: 'tx-112',
    title: 'Technical Book & Course Pack',
    amount: 89.0,
    type: 'expense',
    category: 'Education',
    date: '2026-12-02',
    paymentMethod: 'Credit Card',
    notes: 'TypeScript architecture handbook',
    createdAt: '2026-12-02T20:00:00Z',
  },
  {
    id: 'tx-091',
    title: 'Monthly Salary Deposit',
    amount: 4650.0,
    type: 'income',
    category: 'Salary',
    date: '2026-11-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Direct payroll deposit for November',
    createdAt: '2026-11-01T08:30:00Z',
  },
  {
    id: 'tx-092',
    title: 'Maple Street Apartment Rent',
    amount: 1450.0,
    type: 'expense',
    category: 'Housing',
    date: '2026-11-01',
    paymentMethod: 'Bank Transfer',
    notes: 'Monthly lease payment',
    createdAt: '2026-11-01T09:00:00Z',
  },
  {
    id: 'tx-093',
    title: 'November Groceries Summary',
    amount: 486.3,
    type: 'expense',
    category: 'Groceries',
    date: '2026-11-14',
    paymentMethod: 'Credit Card',
    notes: 'Supermarket and farmers market purchases',
    createdAt: '2026-11-14T16:00:00Z',
  },
  {
    id: 'tx-094',
    title: 'Quarterly Dividend Payout',
    amount: 310.0,
    type: 'income',
    category: 'Investments',
    date: '2026-11-18',
    paymentMethod: 'Bank Transfer',
    notes: 'Index fund quarterly distribution',
    createdAt: '2026-11-18T11:00:00Z',
  },
  {
    id: 'tx-095',
    title: 'Dining & Cafes',
    amount: 245.1,
    type: 'expense',
    category: 'Dining',
    date: '2026-11-22',
    paymentMethod: 'Credit Card',
    notes: 'Weekend brunch and coffee shops',
    createdAt: '2026-11-22T14:20:00Z',
  },
  {
    id: 'tx-096',
    title: 'City Metro & Rideshare',
    amount: 142.5,
    type: 'expense',
    category: 'Transport',
    date: '2026-11-25',
    paymentMethod: 'Debit Card',
    notes: 'Transit pass and airport shuttle',
    createdAt: '2026-11-25T18:05:00Z',
  },
];

export function formatCurrency(value: number, options?: { showSign?: boolean }): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);

  if (options?.showSign) {
    if (value > 0) return `+${formatted}`;
    if (value < 0) return `-${formatted}`;
  } else if (value < 0) {
    return `-${formatted}`;
  }

  return formatted;
}

export function formatShortDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatMonthLabel(monthKey: string): string {
  if (monthKey === 'all') return 'All Time';
  const [year, month] = monthKey.split('-').map(Number);
  if (!year || !month) return monthKey;
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function exportTransactionsToCsv(transactions: Transaction[], filename = 'clearledger-transactions.csv') {
  const headers = ['Date', 'Title', 'Type', 'Category', 'Payment Method', 'Amount', 'Notes'];
  const escapeCell = (val: string | number) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = transactions.map((tx) => [
    tx.date,
    tx.title,
    tx.type,
    tx.category,
    tx.paymentMethod,
    tx.type === 'expense' ? (-tx.amount).toFixed(2) : tx.amount.toFixed(2),
    tx.notes,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
