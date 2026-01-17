import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { useAuth } from '../context/AuthContext';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import TransactionCard from '../components/transactions/TransactionCard';
import BalanceCard from '../components/dashboard/BalanceCard';
import QuickStats from '../components/dashboard/QuickStats';
import logo from '../assets/logo.png'; 

const Dashboard = () => {
  const { transactions, openModal, deleteTransaction } = useContext(GlobalContext);
  const { currentUser } = useAuth();

  return (
    <div className="p-6 md:p-10 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Welcome back,</p>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {currentUser?.displayName || 'User'}
            </h1>
          </div>
          
          {/* --- MOBILE LOGO (Click to Refresh) --- */}
          <button 
            onClick={() => window.location.reload()}
            className="md:hidden active:scale-90 transition-transform"
          >
            <img 
              src={logo} 
              alt="Logo" 
              className="h-16 w-auto object-contain drop-shadow-md"
            />
          </button>
        </div>

        {/* Desktop Add Button */}
        <button onClick={() => openModal()} className="hidden md:flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold hover:opacity-90 shadow-lg transition-transform active:scale-95">
          <Plus size={20} /> Add Transaction
        </button>
      </div>

      {/* TOP GRID: Balance vs Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-stretch">
        
        {/* LEFT: Main Balance */}
        <div className="lg:col-span-2 flex flex-col h-full">
          <div className="h-full">
             <BalanceCard />
          </div>
        </div>

        {/* RIGHT: Budget & Stats */}
        <div className="flex flex-col h-full">
          <div className="h-full">
             <QuickStats />
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <section className="bg-white dark:bg-[#1c1c1e] rounded-[2rem] p-6 md:p-8 border border-gray-100 dark:border-zinc-800 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-xl text-gray-900 dark:text-white">Recent Transactions</h3>
          <Link to="/transactions" className="text-sm font-medium text-blue-500 hover:text-blue-400">View All</Link>
        </div>
        <div className="space-y-4">
          {transactions.length > 0 ? (
            transactions.slice(0, 5).map(t => (
              <TransactionCard 
                key={t.id} 
                transaction={t} 
                onEdit={openModal} 
                onDelete={deleteTransaction} 
              />
            ))
          ) : (
            <div className="text-center py-10 opacity-50">No transactions yet.</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;