import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_BUDGETS,
  DEFAULT_CATEGORIES,
  INITIAL_TRANSACTIONS,
} from '../data/seedData';
import {
  CategoryBudget,
  CategoryDefinition,
  Transaction,
  TransactionDraft,
  TransactionType,
} from '../types/ledger';

const STORAGE_KEYS = {
  transactions: 'clearledger_transactions_v1',
  budgets: 'clearledger_budgets_v1',
  categories: 'clearledger_categories_v1',
};

function readFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useLedgerStore() {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    readFromStorage(STORAGE_KEYS.transactions, INITIAL_TRANSACTIONS)
  );
  const [budgets, setBudgets] = useState<CategoryBudget[]>(() =>
    readFromStorage(STORAGE_KEYS.budgets, DEFAULT_BUDGETS)
  );
  const [categories, setCategories] = useState<CategoryDefinition[]>(() =>
    readFromStorage(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(transactions));
    } catch {
      // Ignore quota errors in private browsing modes
    }
  }, [transactions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.budgets, JSON.stringify(budgets));
    } catch {
      // Ignore quota errors
    }
  }, [budgets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
    } catch {
      // Ignore quota errors
    }
  }, [categories]);

  const addTransaction = useCallback((draft: TransactionDraft): Transaction => {
    const newTx: Transaction = {
      ...draft,
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    setTransactions((prev) => [newTx, ...prev]);
    return newTx;
  }, []);

  const updateTransaction = useCallback((id: string, draft: TransactionDraft) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, ...draft } : tx))
    );
  }, []);

  const deleteTransaction = useCallback((id: string): Transaction | undefined => {
    let removed: Transaction | undefined;
    setTransactions((prev) => {
      removed = prev.find((tx) => tx.id === id);
      return prev.filter((tx) => tx.id !== id);
    });
    return removed;
  }, []);

  const bulkDeleteTransactions = useCallback((ids: string[]): Transaction[] => {
    const idSet = new Set(ids);
    let removed: Transaction[] = [];
    setTransactions((prev) => {
      removed = prev.filter((tx) => idSet.has(tx.id));
      return prev.filter((tx) => !idSet.has(tx.id));
    });
    return removed;
  }, []);

  const restoreTransactions = useCallback((items: Transaction[]) => {
    if (items.length === 0) return;
    setTransactions((prev) => {
      const existingIds = new Set(prev.map((t) => t.id));
      const toRestore = items.filter((item) => !existingIds.has(item.id));
      return [...toRestore, ...prev];
    });
  }, []);

  const updateBudgetLimit = useCallback((category: string, monthlyLimit: number) => {
    setBudgets((prev) => {
      const exists = prev.some((b) => b.category === category);
      if (exists) {
        return prev.map((b) =>
          b.category === category ? { ...b, monthlyLimit } : b
        );
      }
      return [...prev, { category, monthlyLimit }];
    });
  }, []);

  const removeBudget = useCallback((category: string) => {
    setBudgets((prev) => prev.filter((b) => b.category !== category));
  }, []);

  const addCategory = useCallback(
    (name: string, type: TransactionType, color: string): { ok: boolean; error?: string } => {
      const trimmed = name.trim();
      if (!trimmed) return { ok: false, error: 'Category name is required.' };
      const duplicate = categories.some(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) return { ok: false, error: 'A category with this name already exists.' };

      setCategories((prev) => [
        ...prev,
        { name: trimmed, type, color, isCustom: true },
      ]);
      return { ok: true };
    },
    [categories]
  );

  const deleteCategory = useCallback((name: string) => {
    setCategories((prev) => prev.filter((c) => c.name !== name));
    setBudgets((prev) => prev.filter((b) => b.category !== name));
  }, []);

  const resetToSampleData = useCallback(() => {
    setTransactions(INITIAL_TRANSACTIONS);
    setBudgets(DEFAULT_BUDGETS);
    setCategories(DEFAULT_CATEGORIES);
  }, []);

  const clearAllTransactions = useCallback(() => {
    setTransactions([]);
  }, []);

  return {
    transactions,
    budgets,
    categories,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    bulkDeleteTransactions,
    restoreTransactions,
    updateBudgetLimit,
    removeBudget,
    addCategory,
    deleteCategory,
    resetToSampleData,
    clearAllTransactions,
  };
}
