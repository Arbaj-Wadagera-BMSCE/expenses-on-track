import React, { useState, useEffect, useRef } from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import useLongPress from '../../hooks/useLongPress';
import { getCategoryIcon } from '../../utils/categoryList';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);
  const cardRef = useRef(null);

  const categoryData = getCategoryIcon(transaction.category);
  const Icon = categoryData.icon;

  // --- Handlers ---
  const handleLongPress = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    setShowMenu(true);
  };

  const handleNormalClick = () => {
    if (showMenu) setShowMenu(false);
  };

  const handleEditClick = (e) => {
    e.stopPropagation(); 
    setShowMenu(false);
    onEdit(transaction);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation(); 
    setShowMenu(false);
    if(confirm("Delete this transaction?")) {
      onDelete(transaction.id);
    }
  };

  const stopPropagation = (e) => e.stopPropagation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside, true);
    document.addEventListener('touchstart', handleClickOutside, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside, true);
      document.removeEventListener('touchstart', handleClickOutside, true);
    };
  }, []);

  const bind = useLongPress(handleLongPress, handleNormalClick);

  return (
    <div 
      ref={cardRef}
      {...bind}
      className={`relative flex items-center justify-between p-4 rounded-2xl transition-all duration-300 border border-transparent select-none overflow-hidden
        ${showMenu ? 'scale-[1.02] shadow-xl z-30' : 'hover:bg-gray-50 dark:hover:bg-white/5 hover:border-gray-200 dark:hover:border-white/5 cursor-pointer active:scale-[0.98]'}
        bg-white dark:bg-[#1c1c1e]`}
    >
      
      {/* --- CONTENT LAYER --- */}
      {/* FIXED: Increased opacity from 10 to 40 so content is visible behind buttons */}
      <div className={`flex items-center justify-between w-full transition-all duration-300 ${showMenu ? 'opacity-40 blur-[1px] grayscale-[30%]' : 'opacity-100'}`}>
        <div className="flex items-center gap-4 overflow-hidden">
          <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${categoryData.bg} ${categoryData.color} shadow-sm`}>
             <Icon size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-base font-semibold text-gray-900 dark:text-white truncate">{transaction.text}</p>
            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1 truncate">
              <span className="bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400 shrink-0">{transaction.category}</span>
              <span className="text-[10px] uppercase font-bold tracking-wide text-gray-400 truncate">• {transaction.accountName || 'Cash'}</span>
            </div>
          </div>
        </div>

        <div className="text-right shrink-0 ml-2">
          <p className={`text-base font-bold ${transaction.amount < 0 ? 'text-gray-900 dark:text-white' : 'text-green-500'}`}>
            {transaction.amount < 0 ? '-' : '+'}₹{Math.abs(transaction.amount)}
          </p>
        </div>
      </div>

      {/* --- OVERLAY MENU LAYER --- */}
      {showMenu && (
        // FIXED: Reduced background opacity (bg-black/30) so you can see through it
        <div className="absolute inset-0 z-50 flex items-center justify-center w-full h-full bg-white/20 dark:bg-black/30 backdrop-blur-[2px] rounded-2xl animate-in fade-in duration-200">
          
          <div className="flex flex-row items-center justify-center gap-8 w-full">
            {/* Edit Button */}
            <button 
              onClick={handleEditClick}
              onMouseDown={stopPropagation}
              onTouchStart={stopPropagation}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-500/40 transform transition-transform active:scale-90 border-2 border-white/20 hover:scale-110">
                <Edit2 size={20} />
              </div>
              <span className="text-[10px] font-bold text-white bg-black/50 px-2 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-md shadow-sm">Edit</span>
            </button>

            {/* Delete Button */}
            <button 
              onClick={handleDeleteClick}
              onMouseDown={stopPropagation}
              onTouchStart={stopPropagation}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-red-500/40 transform transition-transform active:scale-90 border-2 border-white/20 hover:scale-110">
                <Trash2 size={20} />
              </div>
              <span className="text-[10px] font-bold text-white bg-black/50 px-2 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-md shadow-sm">Delete</span>
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default TransactionCard;