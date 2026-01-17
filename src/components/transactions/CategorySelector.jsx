import React from 'react';
import { categories } from '../../utils/categoryList';

const CategorySelector = ({ selectedCategory, setCategory }) => {
  return (
    <div className="flex flex-wrap gap-3 content-start pb-4">
      {categories.map((cat, index) => {
        const isSelected = selectedCategory === cat.label;
        const Icon = cat.icon;
        
        return (
          <button
            key={index}
            type="button"
            onClick={() => setCategory(cat.label)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200 
              ${cat.bg} border-transparent
              ${isSelected 
                ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-105 opacity-100' 
                : 'opacity-70 hover:opacity-100 hover:scale-105'
              }`}
          >
            {/* Icon */}
            <span className={cat.color}>
              <Icon size={15} />
            </span>
            {/* Label */}
            <span className={`text-xs font-semibold whitespace-nowrap ${isSelected ? 'text-white' : 'text-gray-300'}`}>
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategorySelector;