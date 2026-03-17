import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Transaction, TransactionContextType } from '../types';

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

export const TransactionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('spendsmart_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse transactions from local storage', e);
        return [];
      }
    }
    // Mock data for initial view
    return [
      { id: '1', amount: 5000000, type: 'income', category: 'Lương', date: new Date().toISOString(), note: 'Lương tháng 3' },
      { id: '2', amount: 150000, type: 'expense', category: 'Ăn uống', date: new Date().toISOString(), note: 'Ăn trưa' },
      { id: '3', amount: 300000, type: 'expense', category: 'Mua sắm', date: new Date(Date.now() - 86400000).toISOString(), note: 'Mua áo thun' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('spendsmart_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const { balance, totalIncome, totalExpense } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else expense += t.amount;
    });
    return {
      balance: income - expense,
      totalIncome: income,
      totalExpense: expense,
    };
  }, [transactions]);

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction, balance, totalIncome, totalExpense }}>
      {children}
    </TransactionContext.Provider>
  );
};
