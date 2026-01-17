import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { Search, Download, Filter, Printer } from 'lucide-react';
import AddTransactionForm from '../components/transactions/AddTransactionForm';
import TransactionCard from '../components/transactions/TransactionCard'; // IMPORTED

const Transactions = () => {
  const { transactions, deleteTransaction } = useContext(GlobalContext);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); 
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filter Logic
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' ? true : 
                        filterType === 'income' ? t.amount > 0 : t.amount < 0;
    return matchesSearch && matchesType;
  });

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowAddForm(true);
  };

  const handleClose = () => {
    setShowAddForm(false);
    setEditingTransaction(null);
  };

  // CSV Export
  const downloadCSV = () => {
    const headers = ['Date', 'Time', 'Description', 'Category', 'Account', 'Amount', 'Type'];
    const rows = filteredTransactions.map(t => [
      t.date,
      t.time || '',
      t.text,
      t.category,
      t.accountName || 'Cash',
      Math.abs(t.amount),
      t.amount > 0 ? 'Income' : 'Expense'
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="p-6 md:p-10 pb-32 min-h-screen">
      
      {/* SCREEN VIEW */}
      <div className="screen-only">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 no-print">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
            <p className="text-sm text-gray-500">Manage your history</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.print()}
              className="flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity"
            >
              <Printer size={16} /> Print PDF
            </button>
            <button 
              onClick={downloadCSV}
              className="flex items-center gap-2 bg-gray-100 dark:bg-zinc-900 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors"
            >
              <Download size={16} /> CSV
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-6 no-print">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by name or category..." 
              className="w-full bg-white dark:bg-[#1c1c1e] text-gray-900 dark:text-white p-3 pl-11 rounded-xl outline-none border border-gray-100 dark:border-zinc-800 focus:border-blue-500 dark:focus:border-blue-500 transition-colors text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex bg-gray-100 dark:bg-[#1c1c1e] p-1 rounded-xl">
            {['all', 'income', 'expense'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                  filterType === type 
                    ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction List */}
        <div className="space-y-3 no-print">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map(t => (
              <TransactionCard 
                key={t.id} 
                transaction={t} 
                onEdit={handleEdit} 
                onDelete={deleteTransaction} 
              />
            ))
          ) : (
            <div className="text-center py-20">
              <Filter size={48} className="mx-auto text-gray-300 dark:text-zinc-700 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No transactions found.</p>
            </div>
          )}
        </div>
      </div>

      {/* PRINT VIEW (Table Only) */}
      <div className="print-only">
        <h1 className="text-3xl font-bold mb-2 text-black dark:text-white">Transaction Report</h1>
        <p className="text-gray-500 mb-8">Generated on {new Date().toLocaleDateString()}</p>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-black dark:border-white">
              <th className="py-2 text-sm font-bold uppercase text-gray-600 dark:text-gray-300">Date</th>
              <th className="py-2 text-sm font-bold uppercase text-gray-600 dark:text-gray-300">Description</th>
              <th className="py-2 text-sm font-bold uppercase text-gray-600 dark:text-gray-300">Category</th>
              <th className="py-2 text-sm font-bold uppercase text-gray-600 dark:text-gray-300">Account</th>
              <th className="py-2 text-sm font-bold uppercase text-right text-gray-600 dark:text-gray-300">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id} className="border-b border-gray-200 dark:border-zinc-800">
                <td className="py-3 text-sm text-black dark:text-white">{t.date} <span className="text-gray-400 text-xs block">{t.time}</span></td>
                <td className="py-3 text-sm font-medium text-black dark:text-white">{t.text}</td>
                <td className="py-3 text-sm text-gray-600 dark:text-gray-300">
                  <span className="border border-gray-300 dark:border-zinc-700 px-2 py-1 rounded-md text-xs">{t.category}</span>
                </td>
                <td className="py-3 text-sm text-gray-600 dark:text-gray-300 uppercase text-xs tracking-wider">{t.accountName || 'Cash'}</td>
                <td className={`py-3 text-sm font-bold text-right ${t.amount > 0 ? 'text-green-600' : 'text-black dark:text-white'}`}>
                  {t.amount > 0 ? '+' : '-'}₹{Math.abs(t.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddForm && <AddTransactionForm onClose={handleClose} existingTransaction={editingTransaction} />}
    </div>
  );
};

export default Transactions;