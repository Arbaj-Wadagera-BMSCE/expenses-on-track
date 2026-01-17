import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, CartesianGrid, Legend } from 'recharts';
import { TrendingUp, PieChart as PieIcon, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { getCategoryIcon } from '../utils/categoryList';

// --- CUSTOM TOOLTIPS ---
const CustomPieTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const CategoryIcon = data.icon;
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-4 rounded-2xl shadow-xl flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${data.bg} ${data.color}`}>
          <CategoryIcon size={20} />
        </div>
        <div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">{data.name}</p>
          <p className="text-white text-lg font-bold">₹{data.value}</p>
        </div>
      </div>
    );
  }
  return null;
};

const CustomLineTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-4 rounded-2xl shadow-xl min-w-[150px]">
        <p className="text-gray-400 text-xs mb-3 font-bold uppercase border-b border-zinc-800 pb-2">{label}</p>
        <div className="space-y-2">
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="text-gray-200 text-xs font-medium">{entry.name}</span>
              </div>
              <span className="text-white font-bold text-xs">₹{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  const { transactions } = useContext(GlobalContext);

  if (transactions.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[60vh] text-center opacity-50">
        <BarChart3 size={48} className="mb-4 text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Analysis Yet</h2>
        <p className="text-gray-500">Add transactions to see your financial breakdown.</p>
      </div>
    );
  }

  // 1. FILTER: Current Month Only
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  // 2. TOTALS
  const incomeTotal = monthlyTransactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
  const expenseTotal = monthlyTransactions.filter(t => t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);

  // 3. PIE DATA
  const categoryTotals = {};
  monthlyTransactions.filter(t => t.amount < 0).forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
  });
  const pieData = Object.keys(categoryTotals).map((key, index) => {
    const catData = getCategoryIcon(key);
    return {
      name: key,
      value: categoryTotals[key],
      color: ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'][index % 6],
      icon: catData.icon,
      bg: catData.bg,
      iconColor: catData.color
    };
  });

  // 4. MULTI-LINE CHART DATA
  // Find categories used this month
  const activeCategories = [...new Set(monthlyTransactions.filter(t => t.amount < 0).map(t => t.category))];
  
  // Generate days 1-31 (or current date)
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const fullMonthDates = Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(currentYear, currentMonth, i + 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });

  const trendData = fullMonthDates.map(dateStr => {
    const dayObj = {
      name: new Date(dateStr).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    };
    activeCategories.forEach(cat => dayObj[cat] = 0); // Init 0
    
    monthlyTransactions
      .filter(t => t.date === dateStr && t.amount < 0)
      .forEach(t => {
        dayObj[t.category] = (dayObj[t.category] || 0) + Math.abs(t.amount);
      });
    return dayObj;
  });

  // Color map for lines
  const getLineColor = (cat) => {
    const map = {
      'Food & Dining': '#f97316', 'Groceries': '#10b981', 'Utilities': '#eab308', 
      'Fuel': '#ef4444', 'Travel': '#0ea5e9', 'Shopping': '#ec4899', 'Rent': '#14b8a6'
    };
    return map[cat] || '#8b5cf6'; // Default purple
  };

  return (
    <div className="p-6 md:p-10 pb-32 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
        Analytics <span className="text-xs font-normal text-gray-500 bg-gray-100 dark:bg-zinc-800 px-2 py-1 rounded-md">This Month</span>
      </h1>
      
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-[#1c1c1e] p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-green-100 dark:bg-green-500/10 rounded-2xl text-green-600 dark:text-green-500"><ArrowUpRight size={24} /></div>
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Income</span>
           </div>
           <h3 className="text-3xl font-bold text-gray-900 dark:text-white">₹{incomeTotal.toLocaleString()}</h3>
        </div>
        <div className="bg-white dark:bg-[#1c1c1e] p-6 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm relative overflow-hidden">
           <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-red-100 dark:bg-red-500/10 rounded-2xl text-red-600 dark:text-red-500"><ArrowDownRight size={24} /></div>
             <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Expense</span>
           </div>
           <h3 className="text-3xl font-bold text-gray-900 dark:text-white">₹{expenseTotal.toLocaleString()}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* MULTI-LINE GRAPH */}
        <div className="bg-white dark:bg-[#1c1c1e] p-6 rounded-[2rem] border border-gray-100 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-500 rounded-lg"><TrendingUp size={20} /></div>
            <h2 className="font-bold text-gray-900 dark:text-white">Category Trends</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.1} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} dy={10} minTickGap={15} />
                <Tooltip content={<CustomLineTooltip />} cursor={{stroke: '#52525b', strokeWidth: 1, strokeDasharray: '4 4'}} />
                {activeCategories.map(cat => (
                  <Line 
                    key={cat}
                    type="monotone" 
                    dataKey={cat} 
                    stroke={getLineColor(cat)} 
                    strokeWidth={3} 
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="bg-white dark:bg-[#1c1c1e] p-6 rounded-[2rem] border border-gray-100 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
             <div className="p-2 bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-500 rounded-lg"><PieIcon size={20} /></div>
             <h2 className="font-bold text-gray-900 dark:text-white">Expense Breakdown</h2>
          </div>
          <div className="flex items-center justify-center h-64">
             {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                      {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
             ) : (
                <div className="flex flex-col items-center justify-center opacity-50">
                  <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-2"><PieIcon size={20} className="text-gray-400" /></div>
                  <p className="text-gray-500 text-sm">No expenses this month.</p>
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;