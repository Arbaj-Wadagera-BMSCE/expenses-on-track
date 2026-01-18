import React, { useContext, useState, useMemo } from 'react';
import { GlobalContext } from '../context/GlobalState';
import TransactionCard from '../components/transactions/TransactionCard';
import { Search, Printer, Download, Filter } from 'lucide-react';

const Transactions = () => {
  const { transactions, deleteTransaction, openModal } = useContext(GlobalContext);
  
  // State for Filters
  const [timeFilter, setTimeFilter] = useState('Weekly');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const timeOptions = ['Daily', 'Weekly', 'Monthly', 'Yearly'];
  const typeOptions = ['ALL', 'INCOME', 'EXPENSE'];

  // --- 1. CSV EXPORT FUNCTION ---
  const handleCSV = () => {
    const headers = ["Date", "Description", "Category", "Amount", "Type"];
    const csvContent = [
      headers.join(","),
      ...transactions.map(t => [
        new Date(t.date).toLocaleDateString(),
        `"${t.text}"`,
        t.category,
        t.amount,
        t.amount > 0 ? "Income" : "Expense"
      ].join(","))
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
  };

  const handlePrint = () => window.print();

  // --- 2. FILTERING LOGIC ---
  const filteredList = useMemo(() => {
    return transactions.filter(t => {
      // Safe Type Check
      const txnType = t.type ? t.type.toUpperCase() : (t.amount > 0 ? 'INCOME' : 'EXPENSE');
      const matchesType = typeFilter === 'ALL' || txnType === typeFilter;
      
      const matchesSearch = 
        (t.text || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (t.category || '').toLowerCase().includes(searchTerm.toLowerCase());
        
      return matchesType && matchesSearch;
    });
  }, [transactions, typeFilter, searchTerm]);

  // --- 3. GROUPING LOGIC ---
  const groupedTransactions = useMemo(() => {
    return filteredList.reduce((acc, transaction) => {
      const date = new Date(transaction.date);
      let groupKey = '';

      if (timeFilter === 'Daily') {
        groupKey = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      } else if (timeFilter === 'Weekly') {
        const first = date.getDate() - date.getDay();
        const last = first + 6;
        const firstDay = new Date(date.setDate(first)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        const lastDay = new Date(date.setDate(last)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        groupKey = `${firstDay} - ${lastDay}`;
      } else if (timeFilter === 'Monthly') {
        groupKey = date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      } else {
        groupKey = date.getFullYear().toString();
      }

      if (!acc[groupKey]) acc[groupKey] = [];
      acc[groupKey].push(transaction);
      return acc;
    }, {});
  }, [filteredList, timeFilter]);

  return (
    <div className="p-6 md:p-10 min-h-screen pb-40 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your history</p>
        </div>

        <div className="flex gap-3 no-print">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black font-medium text-sm hover:opacity-80 transition-opacity"
          >
            <Printer size={16} /> <span className="hidden sm:inline">Print PDF</span>
          </button>
          <button 
            onClick={handleCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-white/20 text-gray-700 dark:text-white font-medium text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
          >
            <Download size={16} /> <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white/40 dark:bg-black/20 p-2 rounded-2xl border border-white/20 backdrop-blur-md no-print">
        <div className="relative flex-1">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
           <input 
             type="text" 
             placeholder="Search by name or category..." 
             className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/50 dark:bg-black/50 border-none outline-none focus:ring-2 ring-blue-500/20 text-gray-900 dark:text-white placeholder-gray-500"
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
           />
        </div>

        <div className="flex bg-gray-100 dark:bg-zinc-800 p-1 rounded-xl">
          {typeOptions.map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${
                typeFilter === type 
                ? 'bg-white dark:bg-black text-black dark:text-white shadow-sm' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* CARD LIST */}
      <div className="space-y-8 mb-16">
        {Object.keys(groupedTransactions).length > 0 ? (
          Object.entries(groupedTransactions).map(([dateRange, items]) => (
            <div key={dateRange} className="space-y-3">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-xs font-bold text-gray-500 dark:text-zinc-500 uppercase tracking-widest">
                  {dateRange}
                </h3>
                <span className="text-xs font-medium text-gray-400 bg-gray-100 dark:bg-zinc-800/50 px-2 py-1 rounded-md">
                  {items.length} items
                </span>
              </div>
              
              <div className="grid gap-3">
                {items.map(transaction => (
                  <TransactionCard 
                    key={transaction.id} 
                    transaction={transaction} 
                    onDelete={deleteTransaction}
                    onEdit={openModal}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <Filter size={48} className="mb-4 text-gray-400" />
            <p>No transactions found.</p>
          </div>
        )}
      </div>

      {/* TABLE REPORT (Desktop Only) */}
      {filteredList.length > 0 && (
        <div className="hidden md:block bg-white/50 dark:bg-black/30 backdrop-blur-xl rounded-[2rem] border border-white/20 p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Transaction Report</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-white/10">
                  <th className="py-4">Date</th>
                  <th className="py-4">Description</th>
                  <th className="py-4">Category</th>
                  <th className="py-4">Account</th>
                  <th className="py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {filteredList.map((t) => (
                  <tr key={t.id} className="border-b border-gray-100 dark:border-white/5 hover:bg-white/40 dark:hover:bg-white/5 transition-colors">
                    <td className="py-4 text-gray-600 dark:text-gray-300 font-medium">
                      {new Date(t.date).toLocaleDateString()}
                    </td>
                    <td className="py-4 text-gray-900 dark:text-white font-bold">
                      {t.text}
                    </td>
                    <td className="py-4">
                      <span className="px-2 py-1 rounded-md bg-gray-100 dark:bg-white/10 text-xs font-bold text-gray-600 dark:text-gray-300">
                        {t.category}
                      </span>
                    </td>
                    <td className="py-4 text-gray-500 text-xs">
                      {t.account || 'Wallet'}
                    </td>
                    <td className={`py-4 text-right font-bold ${t.amount > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {t.amount > 0 ? '+' : ''}₹{Math.abs(t.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- THEME ADAPTIVE FLOATING PILL --- */}
      <div className="fixed bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-sm no-print">
        <div className="
          bg-white/80 dark:bg-zinc-900/90 
          backdrop-blur-xl p-1.5 rounded-full 
          flex items-center justify-between 
          border border-gray-200 dark:border-white/10 
          shadow-2xl shadow-black/10 dark:shadow-black/40
        ">
          {timeOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setTimeFilter(opt)}
              className={`flex-1 py-3 rounded-full text-xs font-bold transition-all duration-300 ${
                timeFilter === opt 
                ? 'bg-black text-white dark:bg-white dark:text-black shadow-lg scale-105' 
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Transactions;