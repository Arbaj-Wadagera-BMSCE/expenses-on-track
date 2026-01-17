import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, PieChart, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png'; // Ensure this matches your actual filename

const Sidebar = () => {
  const { logout } = useAuth();
  
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <ReceiptText size={20} />, label: 'Transactions', path: '/transactions' },
    { icon: <PieChart size={20} />, label: 'Analytics', path: '/analytics' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ];

  // Refresh Handler
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <aside className="hidden md:flex flex-col w-64 !h-screen !fixed !left-0 !top-0 bg-white dark:bg-black border-r border-gray-200 dark:border-zinc-800 p-6 z-50 overflow-hidden transition-colors duration-300">
      
      {/* --- LOGO (Click to Refresh) --- */}
      <button 
        onClick={handleRefresh}
        title="Click to Refresh App"
        className="flex items-center justify-center mb-10 shrink-0 cursor-pointer hover:opacity-80 transition-all active:scale-95"
      >
        <img 
          src={logo} 
          alt="Expenses On Track" 
          className="h-28 w-auto object-contain drop-shadow-xl"
        />
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg shadow-black/5'
                  : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-900 hover:text-black dark:hover:text-white'
              }`
            }
          >
            {item.icon}
            <span className="font-medium text-sm">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button 
        onClick={logout}
        className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors mt-auto shrink-0"
      >
        <LogOut size={20} />
        <span className="font-medium text-sm">Log Out</span>
      </button>
    </aside>
  );
};

export default Sidebar;