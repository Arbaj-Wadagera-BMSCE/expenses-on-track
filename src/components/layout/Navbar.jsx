import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, PieChart, Settings } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);

  const navItems = [
    { icon: <LayoutDashboard size={24} />, label: 'Home', path: '/' },
    { icon: <ReceiptText size={24} />, label: 'Txns', path: '/transactions' },
    { icon: <PieChart size={24} />, label: 'Stats', path: '/analytics' },
    { icon: <Settings size={24} />, label: 'Settings', path: '/settings' },
  ];

  // Sync active state with URL
  useEffect(() => {
    const index = navItems.findIndex(item => item.path === location.pathname);
    if (index !== -1) setActiveIndex(index);
  }, [location.pathname]);

  return (
    // CONTAINER: Fixed at bottom, Glass Effect
    <nav className="md:hidden fixed bottom-6 left-4 right-4 z-40 h-20">
      <div 
        className="
          w-full h-full relative
          rounded-[2.5rem] 
          bg-white/10 dark:bg-black/40 
          backdrop-blur-[50px] saturate-150
          border border-white/20 dark:border-white/10
          shadow-2xl shadow-black/20
          overflow-hidden
        "
      >
        {/* SLIDING PILL BACKGROUND (The "Liquid" Highlight) */}
        {/* We use a 25% width box that slides across the 100% container */}
        <div 
          className="absolute top-0 bottom-0 left-0 w-1/4 h-full flex items-center justify-center transition-transform duration-300 cubic-bezier(0.2, 0.8, 0.2, 1)"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        >
          {/* The Visual Pill Circle */}
          <div className="w-14 h-14 rounded-full bg-white dark:bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.3)] dark:shadow-none" />
        </div>

        {/* ICONS GRID (On top of the slider) */}
        <div className="grid grid-cols-4 h-full w-full relative z-10">
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center transition-all duration-300 ${
                  isActive 
                    ? 'text-black dark:text-white scale-110' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`
              }
            >
              {item.icon}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;