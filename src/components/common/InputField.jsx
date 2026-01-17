import React from 'react';

const InputField = ({ label, type = "text", value, onChange, placeholder, icon: Icon, autoFocus }) => {
  return (
    <div className="w-full">
      {label && <label className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-2 block">{label}</label>}
      <div className="relative group">
        {Icon && <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className={`w-full bg-gray-50 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-white p-4 rounded-2xl outline-none focus:border-blue-500 transition-all ${Icon ? 'pl-12' : ''}`}
        />
      </div>
    </div>
  );
};

export default InputField;