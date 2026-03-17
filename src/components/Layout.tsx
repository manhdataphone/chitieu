import React, { useState } from 'react';
import { Home, PieChart, Bell, Plus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-900 font-sans max-w-md mx-auto shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-white shadow-sm z-10">
        <h1 className="text-2xl font-bold text-gray-900">SpendSmart</h1>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-20 pb-safe">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center p-2 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Home size={24} />
          <span className="text-[10px] mt-1 font-medium">Trang chủ</span>
        </button>
        
        <button 
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center p-2 mr-8 ${activeTab === 'stats' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <PieChart size={24} />
          <span className="text-[10px] mt-1 font-medium">Thống kê</span>
        </button>

        {/* Floating Action Button (FAB) */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-6">
          <button className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-transform active:scale-95 flex items-center justify-center">
            <Plus size={28} strokeWidth={2.5} />
          </button>
        </div>

        <button 
          onClick={() => setActiveTab('reminders')}
          className={`flex flex-col items-center p-2 ml-8 ${activeTab === 'reminders' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Bell size={24} />
          <span className="text-[10px] mt-1 font-medium">Nhắc nhở</span>
        </button>
      </nav>
    </div>
  );
};
