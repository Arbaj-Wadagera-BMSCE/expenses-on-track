import React, { useContext, useState } from 'react';
import { GlobalContext } from '../../context/GlobalState';
import { CreditCard, Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import Card from '../common/Card';
import RenameModal from './RenameModal';

const BalanceCard = () => {
  const { transactions, accounts, addAccount, editAccount, deleteAccount } = useContext(GlobalContext);
  
  // --- STATE ---
  const [showTotalBalance, setShowTotalBalance] = useState(true);
  const [visibleAccounts, setVisibleAccounts] = useState({}); // Tracks visibility per account ID
  
  // Modal State
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  // --- CALCULATIONS ---
  const total = transactions.reduce((acc, t) => acc + t.amount, 0).toFixed(2);

  // Helper to toggle individual account visibility
  const toggleAccountVisibility = (id) => {
    setVisibleAccounts(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Helper to calculate spend per account
  const getAccountSpend = (accountName) => {
    const spend = transactions
      .filter(t => t.accountName === accountName && t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    return spend.toFixed(2);
  };

  // --- ACTIONS ---
  const handleAddAccount = () => {
    // We can use the custom modal for this too, but for now prompt is okay for creation
    // or you can expand the modal to handle "Add" mode.
    const name = prompt("Enter Bank Name (e.g. HDFC, Slice):");
    if (!name) return;
    const colors = ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500'];
    addAccount({ name, type: 'bank', balance: 0, color: colors[Math.floor(Math.random() * colors.length)] });
  };

  // Open the custom modal
  const openRenameModal = (acc) => {
    setSelectedAccount(acc);
    setIsRenameOpen(true);
  };

  // Handle the actual rename logic
  const handleRenameConfirm = (newName) => {
    if (selectedAccount && newName && newName !== selectedAccount.name) {
      editAccount({ ...selectedAccount, name: newName });
    }
    setIsRenameOpen(false);
    setSelectedAccount(null);
  };

  const handleDelete = (id) => {
    if(confirm("Delete this account?")) deleteAccount(id);
  }

  return (
    <>
      <Card className="h-full flex flex-col justify-between w-full">
        <div className="mb-6">
          {/* Header Row: Label + Eye Icon */}
          <div className="flex items-center gap-3 mb-2">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Balance</p>
            <button 
              onClick={() => setShowTotalBalance(!showTotalBalance)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
            >
              {showTotalBalance ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
          </div>

          {/* Balance Amount */}
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white truncate">
            {showTotalBalance ? `₹${total}` : '••••••••'}
          </h1>
        </div>

        <div className="mt-auto">
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">My Accounts</p>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar items-center">
            
            {accounts.map(acc => {
              const spent = getAccountSpend(acc.name);
              const isVisible = visibleAccounts[acc.id];

              return (
                <div key={acc.id} className="group relative min-w-[140px] w-[140px] h-32 p-4 rounded-2xl bg-gray-50 dark:bg-black/40 border border-gray-100 dark:border-zinc-800/50 hover:border-gray-300 dark:hover:border-zinc-600 transition-all flex flex-col justify-between shrink-0">
                  
                  {/* Top Row: Icon + Actions */}
                  <div className="flex justify-between items-start">
                    <div className={`w-8 h-8 rounded-full ${acc.color} flex items-center justify-center text-white shadow-sm`}>
                      <CreditCard size={14} />
                    </div>
                    {/* Hover Actions */}
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => {e.stopPropagation(); openRenameModal(acc)}} className="text-gray-400 hover:text-white"><Pencil size={12} /></button>
                      {acc.type !== 'cash' && <button onClick={(e) => {e.stopPropagation(); handleDelete(acc.id)}} className="text-red-400 hover:text-red-500"><Trash2 size={12} /></button>}
                    </div>
                  </div>

                  {/* Bottom Row: Name + Spent + Eye */}
                  <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate mb-1">{acc.name}</p>
                    
                    <div className="flex items-center justify-between">
                      <p className={`text-xs font-mono tracking-wider ${isVisible ? 'text-red-500' : 'text-gray-500'}`}>
                        {isVisible ? `-₹${spent}` : '****'}
                      </p>
                      
                      {/* Individual Eye Toggle */}
                      <button 
                        onClick={(e) => {e.stopPropagation(); toggleAccountVisibility(acc.id)}}
                        className="text-gray-300 hover:text-gray-500 dark:text-gray-600 dark:hover:text-gray-400"
                      >
                        {isVisible ? <Eye size={12} /> : <EyeOff size={12} />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            <button onClick={handleAddAccount} className="min-w-[60px] h-32 flex items-center justify-center rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-800 hover:border-zinc-500 dark:hover:border-zinc-600 transition-colors shrink-0">
              <Plus size={24} className="text-gray-400" />
            </button>
          </div>
        </div>
      </Card>

      {/* --- CUSTOM RENAME MODAL --- */}
      <RenameModal 
        isOpen={isRenameOpen}
        title="Rename Account"
        initialValue={selectedAccount?.name || ''}
        onClose={() => setIsRenameOpen(false)}
        onConfirm={handleRenameConfirm}
      />
    </>
  );
};

export default BalanceCard;