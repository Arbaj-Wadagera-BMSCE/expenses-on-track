import React, { useContext } from 'react';
import { GlobalContext } from '../../context/GlobalState';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';
import { getCategoryIcon } from '../../utils/categoryList';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 p-3 rounded-xl shadow-xl">
        <p className="text-gray-400 text-xs font-bold uppercase">{data.name}</p>
        <p className="text-white text-lg font-bold">₹{data.value}</p>
      </div>
    );
  }
  return null;
};

const ExpensePieChart = () => {
  const { transactions } = useContext(GlobalContext);

  const currentMonth = new Date().getMonth();
  const monthlyExpenses = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && t.amount < 0;
  });

  const categoryTotals = {};
  monthlyExpenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
  });

  const data = Object.keys(categoryTotals).map((key, index) => {
    const colors = ['#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];
    return { name: key, value: categoryTotals[key], color: colors[index % 6] };
  });

  if (data.length === 0) return <div className="h-64 flex items-center justify-center text-gray-500">No Data</div>;

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
            {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensePieChart;