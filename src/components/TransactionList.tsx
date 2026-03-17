import React from 'react';
import { useTransactions } from '../context/TransactionContext';
import { 
  Coffee, 
  ShoppingCart, 
  Briefcase, 
  Home, 
  Car, 
  Zap, 
  HeartPulse, 
  MoreHorizontal
} from 'lucide-react';
import { Transaction } from '../types';

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'ăn uống': return <Coffee size={20} />;
    case 'mua sắm': return <ShoppingCart size={20} />;
    case 'lương': return <Briefcase size={20} />;
    case 'nhà cửa': return <Home size={20} />;
    case 'đi lại': return <Car size={20} />;
    case 'hóa đơn': return <Zap size={20} />;
    case 'sức khỏe': return <HeartPulse size={20} />;
    default: return <MoreHorizontal size={20} />;
  }
};

const getCategoryColor = (category: string, type: 'income' | 'expense') => {
  if (type === 'income') return 'bg-emerald-100 text-emerald-600';
  
  switch (category.toLowerCase()) {
    case 'ăn uống': return 'bg-orange-100 text-orange-600';
    case 'mua sắm': return 'bg-purple-100 text-purple-600';
    case 'nhà cửa': return 'bg-blue-100 text-blue-600';
    case 'đi lại': return 'bg-gray-100 text-gray-600';
    case 'hóa đơn': return 'bg-yellow-100 text-yellow-600';
    case 'sức khỏe': return 'bg-red-100 text-red-600';
    default: return 'bg-gray-100 text-gray-600';
  }
};

export const TransactionList: React.FC = () => {
  const { transactions } = useTransactions();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    } else {
      return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
    }
  };

  // Group transactions by date
  const groupedTransactions = transactions.reduce((acc, transaction) => {
    const date = formatDate(transaction.date);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);

  return (
    <div className="px-6 pb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-900">Giao dịch gần đây</h3>
        <button className="text-sm text-blue-600 font-medium hover:underline">Xem tất cả</button>
      </div>

      {transactions.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          <p>Chưa có giao dịch nào.</p>
          <p className="text-sm mt-1">Hãy nhấn nút + để thêm mới.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedTransactions).map(([date, dayTransactions]) => (
            <div key={date}>
              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{date}</h4>
              <div className="space-y-3">
                {dayTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${getCategoryColor(transaction.category, transaction.type)}`}>
                        {getCategoryIcon(transaction.category)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{transaction.category}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{transaction.note || 'Không có ghi chú'}</p>
                      </div>
                    </div>
                    <div className={`font-bold ${transaction.type === 'income' ? 'text-emerald-600' : 'text-gray-900'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
