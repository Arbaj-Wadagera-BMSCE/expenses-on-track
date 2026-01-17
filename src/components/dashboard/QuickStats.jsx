import React, { useContext } from 'react';
import { GlobalContext } from '../../context/GlobalState';
import { Edit2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '../common/Card';
import useLongPress from '../../hooks/useLongPress';

const QuickStats = () => {
  const { transactions, budget, setBudget } = useContext(GlobalContext);

  const income = transactions.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0).toFixed(2);
  const expense = (transactions.filter(t => t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0)).toFixed(2);
  const budgetProgress = (expense > 0) ? Math.min((expense / budget) * 100, 100) : 0;

  const handleUpdateBudget = () => {
    // Vibrate for feedback
    if (navigator.vibrate) navigator.vibrate(50);
    
    const newBudget = prompt("Enter new monthly budget limit:", budget);
    if (newBudget && !isNaN(newBudget)) setBudget(Number(newBudget));
  };

  // Bind Long Press (No action on single click)
  const bind = useLongPress(handleUpdateBudget, () => {});

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Budget Section (Long Press Enabled) */}
      <Card 
        {...bind} 
        className="flex-1 cursor-pointer group hover:bg-gray-50 dark:hover:bg-zinc-900 min-h-[140px] flex flex-col justify-center select-none active:scale-[0.98]"
      >
        <div className="flex justify-between items-end mb-3">
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase mb-1 flex items-center gap-1">
              Monthly Goal 
              {/* Changed icon to hint at action, visible on hover */}
              <Edit2 size={10} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
            </p>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {Math.round(budgetProgress)}% <span className="text-sm font-normal text-gray-400">used</span>
            </h3>
          </div>
          <p className="text-xs text-gray-400">Limit: ₹{budget}</p>
        </div>
        <div className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${budgetProgress > 90 ? 'bg-red-500' : 'bg-blue-500'}`} 
            style={{ width: `${budgetProgress}%` }}
          ></div>
        </div>
      </Card>

      {/* Stats Row */}
      <div className="flex gap-4 h-full">
        <div className="flex-1 bg-green-500/10 p-5 rounded-[2rem] border border-green-500/20 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-green-500 text-white rounded-full"><ArrowUpRight size={12} /></div>
            <p className="text-green-600 dark:text-green-400 text-xs font-bold uppercase">Income</p>
          </div>
          <p className="text-lg font-bold text-green-700 dark:text-green-500 truncate">+₹{income}</p>
        </div>

        <div className="flex-1 bg-red-500/10 p-5 rounded-[2rem] border border-red-500/20 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-red-500 text-white rounded-full"><ArrowDownRight size={12} /></div>
            <p className="text-red-600 dark:text-red-400 text-xs font-bold uppercase">Expense</p>
          </div>
          <p className="text-lg font-bold text-red-700 dark:text-red-500 truncate">-₹{expense}</p>
        </div>
      </div>
    </div>
  );
};

export default QuickStats;