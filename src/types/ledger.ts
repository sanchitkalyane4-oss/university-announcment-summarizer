export type TransactionType = 'expense' | 'income';

export type PaymentMethod =
  | 'Credit Card'
  | 'Debit Card'
  | 'Bank Transfer'
  | 'Cash'
  | 'Digital Wallet';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string; // YYYY-MM-DD
  paymentMethod: PaymentMethod;
  notes: string;
  createdAt: string;
}

export interface CategoryBudget {
  category: string;
  monthlyLimit: number;
}

export interface CategoryDefinition {
  name: string;
  type: TransactionType;
  color: string;
  isCustom?: boolean;
}

export type WorkspaceView = 'overview' | 'transactions' | 'budgets' | 'categories';

export type SortOption = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc';

export interface TransactionDraft {
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  paymentMethod: PaymentMethod;
  notes: string;
}
