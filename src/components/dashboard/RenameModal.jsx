import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const RenameModal = ({ isOpen, onClose, onConfirm, initialValue, title }) => {
  const [value, setValue] = useState(initialValue);

  // Reset value when modal opens with new data
  useEffect(() => {
    if (isOpen) setValue(initialValue);
  }, [isOpen, initialValue]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-[#1c1c1e] w-full max-w-sm rounded-[2rem] p-6 shadow-2xl border border-white/20 scale-100 animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <input
          autoFocus
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-zinc-700 rounded-xl p-4 text-lg font-medium text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-all mb-6"
        />

        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onConfirm(value)}
            className="flex-1 py-3 rounded-xl font-bold bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  );
};

export default RenameModal;