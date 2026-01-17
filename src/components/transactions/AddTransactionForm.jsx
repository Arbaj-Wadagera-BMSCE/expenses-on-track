import React, { useState, useContext } from 'react';
import { GlobalContext } from '../../context/GlobalState';
import CategorySelector from './CategorySelector';
import { X, Calendar, Clock, Trash2 } from 'lucide-react';

const AddTransactionForm = ({ onClose, existingTransaction = null }) => {
  const { addTransaction, editTransaction, deleteTransaction, accounts } = useContext(GlobalContext);
  
  const [text, setText] = useState(existingTransaction?.text || '');
  const [amount, setAmount] = useState(existingTransaction ? Math.abs(existingTransaction.amount) : '');
  const [category, setCategory] = useState(existingTransaction?.category || 'Others');
  const [type, setType] = useState(existingTransaction?.amount > 0 ? 'income' : 'expense');
  
  const initialAcc = existingTransaction 
    ? accounts.find(a => a.name === existingTransaction.accountName)?.id 
    : accounts[0]?.id;
  const [accountId, setAccountId] = useState(initialAcc || accounts[0]?.id);
  
  const [date, setDate] = useState(existingTransaction?.date || new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(existingTransaction?.time || new Date().toTimeString().slice(0, 5));

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedAccount = accounts.find(acc => acc.id === accountId);
    
    const transactionData = {
      id: existingTransaction ? existingTransaction.id : null,
      text,
      amount: type === 'expense' ? -Math.abs(Number(amount)) : Math.abs(Number(amount)),
      category,
      accountName: selectedAccount ? selectedAccount.name : 'Cash',
      date,
      time
    };

    if (existingTransaction) editTransaction(transactionData);
    else addTransaction(transactionData);
    
    onClose();
  };

  const handleDelete = () => {
    if (confirm("Delete this transaction?")) {
      deleteTransaction(existingTransaction.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 dark:bg-black/90 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-0 md:p-4 transition-all">
      <div className="bg-white dark:bg-black w-full md:max-w-5xl h-[95vh] md:h-auto md:max-h-[85vh] rounded-t-3xl md:rounded-3xl border border-gray-200 dark:border-zinc-800 flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-300">
        
        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-black z-20 rounded-t-3xl">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {existingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-zinc-900 rounded-full text-gray-500 hover:text-black dark:hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* CONTENT - Added pb-40 to clear floating navbar on mobile */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 no-scrollbar pb-40">
          <div className="flex flex-col md:flex-row gap-8 h-full">
            
            {/* LEFT SIDE */}
            <div className="md:w-2/5 space-y-6 flex flex-col">
              
              {/* Toggle */}
              <div className="flex bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl shrink-0">
                <button type="button" onClick={() => setType('expense')} className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${type === 'expense' ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-gray-500'}`}>Expense</button>
                <button type="button" onClick={() => setType('income')} className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${type === 'income' ? 'bg-white dark:bg-zinc-800 text-green-600 dark:text-green-500 shadow-sm' : 'text-gray-500'}`}>Income</button>
              </div>

              {/* Amount */}
              <div className="shrink-0">
                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white text-3xl font-bold py-4 pl-10 pr-4 rounded-2xl outline-none focus:border-green-500 transition-all"
                    autoFocus
                    required
                  />
                </div>
              </div>

              {/* Note */}
              <div className="shrink-0">
                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">Note</label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Expense name"
                  className="w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white p-4 rounded-2xl outline-none focus:border-green-500 transition-all text-sm"
                  required
                />
              </div>

              {/* Date & Time */}
              <div className="flex gap-4 shrink-0">
                <div className="flex-1">
                  <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">Date</label>
                  <div className="relative group">
                    <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white p-4 pl-10 rounded-2xl outline-none focus:border-green-500 text-sm"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">Time</label>
                  <div className="relative group">
                    <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10" />
                    <input 
                      type="time" 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white p-4 pl-10 rounded-2xl outline-none focus:border-green-500 text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Accounts */}
              <div className="shrink-0">
                <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">Account</label>
                <div className="flex gap-3 overflow-x-auto pb-4 pt-1 no-scrollbar">
                  {accounts.map(acc => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setAccountId(acc.id)}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all whitespace-nowrap min-w-max ${
                        accountId === acc.id 
                          ? `bg-black dark:bg-zinc-800 border-black dark:border-white text-white shadow-md transform scale-105` 
                          : 'bg-gray-50 dark:bg-zinc-900/50 border-gray-200 dark:border-zinc-800 text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full ${acc.color}`}></div>
                      <span className="text-sm font-medium">{acc.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="md:w-3/5 border-t md:border-t-0 md:border-l border-gray-100 dark:border-zinc-800 pt-6 md:pt-0 md:pl-8">
              <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-4 block">Select Category</label>
              <CategorySelector selectedCategory={category} setCategory={setCategory} />
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="p-6 border-t border-gray-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-black rounded-b-3xl z-20 flex flex-col gap-3">
          <button 
            onClick={handleSubmit} 
            className="w-full bg-[#FF8A65] hover:bg-[#ff9e7d] text-black font-bold py-4 rounded-xl text-lg shadow-lg active:scale-[0.98] transition-all"
          >
            {existingTransaction ? 'Update Transaction' : 'Add Transaction'}
          </button>

          {/* DELETE BUTTON (Only in Edit Mode) */}
          {existingTransaction && (
            <button 
              onClick={handleDelete} 
              className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 text-red-500 font-bold py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={16} /> Delete Transaction
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default AddTransactionForm;