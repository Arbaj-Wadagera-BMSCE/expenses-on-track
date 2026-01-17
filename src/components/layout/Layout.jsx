import React, { useContext } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import AddTransactionForm from '../transactions/AddTransactionForm';
import { useAuth } from '../../context/AuthContext';
import { GlobalContext } from '../../context/GlobalState';
import { Plus } from 'lucide-react';

const Layout = ({ children }) => {
  const { currentUser } = useAuth();
  const { isModalOpen, closeModal, openModal, editingTransaction } = useContext(GlobalContext);

  if (!currentUser) return children;

  return (
    <div className="flex min-h-screen transition-colors duration-300">
      <Sidebar />

      {/* Main Content: Padding bottom adjusted for floating nav */}
      <main className="flex-1 md:ml-64 min-h-screen w-full relative pb-40 md:pb-0">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      <Navbar />

      {/* --- NEW GLASS PLUS BUTTON (Matches Image) --- */}
      <div className="md:hidden fixed bottom-32 right-6 z-[100] animate-in slide-in-from-bottom-10 duration-500">
        <button 
          onClick={() => openModal()}
          className="
            w-16 h-16 rounded-full 
            flex items-center justify-center 
            backdrop-blur-xl bg-white/20 dark:bg-black/30
            border border-white/40 dark:border-white/20
            shadow-[0_8px_32px_rgba(0,0,0,0.3)]
            active:scale-90 transition-all duration-300
            group
          "
        >
          {/* Inner Plus Icon */}
          <Plus 
            size={32} 
            strokeWidth={2} 
            className="text-black dark:text-white drop-shadow-md group-hover:rotate-90 transition-transform duration-300" 
          />
        </button>
      </div>

      {/* Global Modal */}
      {isModalOpen && (
        <AddTransactionForm 
          onClose={closeModal} 
          existingTransaction={editingTransaction} 
        />
      )}
    </div>
  );
};

export default Layout;