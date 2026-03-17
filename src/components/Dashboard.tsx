import React from 'react';
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import { useTransactions } from '../context/TransactionContext';

export const Dashboard: React.FC = () => {
  const { balance, totalIncome, totalExpense } = useTransactions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Total Balance Card */}
      <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-blue-400 opacity-20 rounded-full blur-xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-2 opacity-80 mb-1">
            <Wallet size={18} />
            <span className="text-sm font-medium">Tổng số dư</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-6">{formatCurrency(balance)}</h2>
          
          <div className="flex justify-between items-center pt-4 border-t border-blue-500/50">
            <div>
              <div className="flex items-center space-x-1 opacity-80 mb-1">
                <ArrowDownRight size={14} className="text-emerald-300" />
                <span className="text-xs">Thu nhập</span>
              </div>
              <p className="font-semibold">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="h-8 w-px bg-blue-500/50"></div>
            <div>
              <div className="flex items-center space-x-1 opacity-80 mb-1">
                <ArrowUpRight size={14} className="text-red-300" />
                <span className="text-xs">Chi tiêu</span>
              </div>
              <p className="font-semibold">{formatCurrency(totalExpense)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
