// buat context data history

import React, { createContext, useContext, useMemo, useState } from 'react';

export type HistoryProductItem = {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  quantity: number;
};

export type Transaction = {
  transactionId: string;
  createdAt: string;
  items: HistoryProductItem[];
  totalItems: number;
  subtotal: number;
  shippingCost: number;
  adminFee: number;
  grandTotal: number;
};

type AddTransactionPayload = {
  items: HistoryProductItem[];
  subtotal: number;
  shippingCost: number;
  adminFee: number;
  grandTotal: number;
};

type HistoryContextType = {
  transactions: Transaction[];
  addTransaction: (payload: AddTransactionPayload) => string;
  getTransactionById: (transactionId: string) => Transaction | undefined;
  clearHistory: () => void;
};

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

function generateTransactionId() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';

  let result = '';

  for (let i = 0; i < 3; i++) {
    result += letters.charAt(Math.floor(Math.random() * letters.length));
  }

  for (let i = 0; i < 3; i++) {
    result += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }

  return result;
}

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (payload: AddTransactionPayload) => {
    let newId = generateTransactionId();

    while (transactions.some((trx) => trx.transactionId === newId)) {
      newId = generateTransactionId();
    }

    const totalItems = payload.items.reduce((sum, item) => sum + item.quantity, 0);

    const newTransaction: Transaction = {
      transactionId: newId,
      createdAt: new Date().toISOString(),
      items: payload.items,
      totalItems,
      subtotal: payload.subtotal,
      shippingCost: payload.shippingCost,
      adminFee: payload.adminFee,
      grandTotal: payload.grandTotal,
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    return newId;
  };

  const getTransactionById = (transactionId: string) => {
    return transactions.find((trx) => trx.transactionId === transactionId);
  };

  const clearHistory = () => {
    setTransactions([]);
  };

  const value = useMemo(
    () => ({
      transactions,
      addTransaction,
      getTransactionById,
      clearHistory,
    }),
    [transactions]
  );

  return (
    <HistoryContext.Provider value={value}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);

  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }

  return context;
}