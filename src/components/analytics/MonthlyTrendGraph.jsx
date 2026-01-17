import React, { useContext } from 'react';
import { GlobalContext } from '../../context/GlobalState';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-4 rounded-2xl shadow-xl">
        <p className="text-gray-400 text-xs mb-2 font-bold uppercase border-b border-zinc-700 pb-1">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
            <span className="text-gray-200 text-xs">{entry.name}:</span>
            <span className="text-white font-bold text-xs">₹{entry.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const MonthlyTrendGraph = () => {
  const { transactions } = useContext(GlobalContext);
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const activeCategories = [...new Set(transactions.filter(t => new Date(t.date).getMonth() === currentMonth && t.amount < 0).map(t => t.category))];
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const data = Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(currentYear, currentMonth, i + 1);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const dayObj = { name: d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) };
    activeCategories.forEach(cat => dayObj[cat] = 0);
    transactions.filter(t => t.date === dateStr && t.amount < 0).forEach(t => dayObj[t.category] = (dayObj[t.category] || 0) + Math.abs(t.amount));
    return dayObj;
  });

  const colors = ['#f97316', '#10b981', '#ef4444', '#0ea5e9', '#ec4899', '#8b5cf6'];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.1} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10}} minTickGap={20} />
          <Tooltip content={<CustomTooltip />} cursor={{stroke: '#52525b', strokeWidth: 1, strokeDasharray: '4 4'}} />
          {activeCategories.map((cat, index) => (
            <Line key={cat} type="monotone" dataKey={cat} stroke={colors[index % colors.length]} strokeWidth={3} dot={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyTrendGraph;