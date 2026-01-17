import React from 'react';

const Card = ({ children, className = '', onClick, ...props }) => {
  return (
    <div 
      onClick={onClick}
      className={`relative bg-white dark:bg-[#1c1c1e] rounded-[2rem] p-6 border border-gray-100 dark:border-zinc-800 shadow-sm transition-all ${className}`}
      {...props} // Spreads event handlers like onMouseDown, onTouchStart
    >
      {children}
    </div>
  );
};

export default Card;