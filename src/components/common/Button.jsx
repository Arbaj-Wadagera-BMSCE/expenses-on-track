import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', icon: Icon }) => {
  const baseStyle = "flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold transition-transform active:scale-95 shadow-lg";
  
  const variants = {
    primary: "bg-black dark:bg-white text-white dark:text-black hover:opacity-90",
    secondary: "bg-gray-100 dark:bg-zinc-800 text-black dark:text-white hover:bg-gray-200 dark:hover:bg-zinc-700",
    danger: "bg-red-500/10 text-red-500 hover:bg-red-500/20",
    outline: "border-2 border-dashed border-gray-300 dark:border-zinc-700 text-gray-400 hover:border-gray-500 hover:text-gray-600"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

export default Button;