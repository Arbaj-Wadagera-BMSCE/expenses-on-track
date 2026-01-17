import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Moon, Sun, Droplets, Palette, Bell, User, ChevronRight, LogOut, Shield, Ban } from 'lucide-react';
import Card from '../components/common/Card';

const Settings = () => {
  const { isDarkMode, toggleTheme, isGlassMode, toggleGlassMode, themeHue, setThemeHue, isDefaultTheme, setNeutralTheme } = useContext(ThemeContext);
  const { currentUser, logout } = useAuth();

  // Helper Toggle Component
  const Toggle = ({ active, onChange }) => (
    <button 
      onClick={onChange}
      className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors duration-300 relative`}
      style={{ backgroundColor: active ? (isDefaultTheme ? (isDarkMode ? '#fff' : '#000') : `hsl(${themeHue}, 90%, 60%)`) : '#3f3f46' }}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform duration-300 ${active ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="p-6 md:p-10 pb-32 min-h-screen max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>

      {/* APPEARANCE SECTION */}
      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 ml-2">Appearance</p>
      <div className="space-y-4 mb-10">
        
        {/* Dark Mode */}
        <Card className="flex items-center justify-between !p-5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
              {isDarkMode ? <Moon size={20} className="text-gray-600 dark:text-white" /> : <Sun size={20} className="text-yellow-500" />}
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">Dark Mode</p>
              <p className="text-xs text-gray-500">Switch between light and dark themes</p>
            </div>
          </div>
          <Toggle active={isDarkMode} onChange={toggleTheme} />
        </Card>

        {/* Glass Mode */}
        <Card className="flex items-center justify-between !p-5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--primary-dim)] flex items-center justify-center">
              <Droplets size={20} style={{ color: isDefaultTheme ? (isDarkMode ? '#fff' : '#000') : `hsl(${themeHue}, 90%, 60%)` }} />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">Glass Theme</p>
              <p className="text-xs text-gray-500">Enable premium iOS translucent blur</p>
            </div>
          </div>
          <Toggle active={isGlassMode} onChange={toggleGlassMode} />
        </Card>

        {/* THEME COLOR GRADE PICKER */}
        <Card className="flex flex-col gap-6 !p-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--primary-dim)] flex items-center justify-center">
              <Palette size={20} style={{ color: isDefaultTheme ? (isDarkMode ? '#fff' : '#000') : `hsl(${themeHue}, 90%, 60%)` }} />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">Accent Color</p>
              <p className="text-xs text-gray-500">Slide to choose your custom interface color</p>
            </div>
          </div>
          
          {/* THE RAINBOW SLIDER (FIXED: Always accessible) */}
          <div className={`relative h-10 w-full rounded-2xl overflow-visible flex items-center transition-all duration-300 ${isDefaultTheme ? 'opacity-50 grayscale' : 'opacity-100'}`}>
            <div 
              className="absolute inset-0 rounded-full w-full h-4 self-center"
              style={{
                background: `linear-gradient(to right, 
                  hsl(0, 90%, 60%), 
                  hsl(60, 90%, 60%), 
                  hsl(120, 90%, 60%), 
                  hsl(180, 90%, 60%), 
                  hsl(240, 90%, 60%), 
                  hsl(300, 90%, 60%), 
                  hsl(360, 90%, 60%)
                )`
              }}
            />
            {/* Input is always clickable now */}
            <input 
              type="range" min="0" max="360" value={themeHue} 
              onChange={(e) => setThemeHue(e.target.value)} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
            <div 
              className="absolute w-8 h-8 bg-white border-4 border-white rounded-full shadow-lg z-10 pointer-events-none transition-transform duration-75 ease-out"
              style={{ 
                left: `calc(${(themeHue / 360) * 100}% - 16px)`,
                backgroundColor: `hsl(${themeHue}, 90%, 60%)`,
                boxShadow: `0 0 15px hsl(${themeHue}, 90%, 60%)`
              }}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            
            {/* Selected Color */}
            <div 
              className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white shadow-sm transition-all duration-200 border border-transparent ${!isDefaultTheme ? 'scale-105 ring-2 ring-offset-2 ring-offset-black ring-white' : 'opacity-30 bg-gray-500'}`}
              style={{ backgroundColor: !isDefaultTheme ? `hsl(${themeHue}, 90%, 60%)` : undefined }}
            >
              Selected Color
            </div>

            {/* Default / Neutral Button */}
            <button
              onClick={setNeutralTheme}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-sm transition-all duration-200 border ${isDefaultTheme ? 'bg-white text-black ring-2 ring-offset-2 ring-offset-black ring-white' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700'}`}
            >
               <Ban size={12} /> Default (No Color)
            </button>

          </div>
        </Card>

      </div>

      <div className="space-y-4 mb-10">
        <Card className="flex items-center justify-between !p-5 cursor-pointer hover:bg-gray-50 dark:hover:bg-zinc-900 transition-colors group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center">
              <User size={20} className="text-gray-600 dark:text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-900 dark:text-white">Account Profile</p>
              <p className="text-xs text-gray-500">{currentUser?.email || 'Manage account'}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-white" />
        </Card>
      </div>

      <button onClick={logout} className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-50 hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20 text-red-500 font-bold transition-all"><LogOut size={20} /> Log Out</button>
    </div>
  );
};

export default Settings;