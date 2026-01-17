import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // 1. Dark Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') !== 'light';
  });

  // 2. Glass Mode
  const [isGlassMode, setIsGlassMode] = useState(() => {
    return localStorage.getItem('glassMode') !== 'false';
  });

  // 3. Theme Hue (0 - 360)
  const [themeHue, setThemeHue] = useState(() => {
    const saved = localStorage.getItem('themeHue');
    return saved ? parseInt(saved) : 217; 
  });

  // 4. Default Neutral Theme (NEW)
  const [isDefaultTheme, setIsDefaultTheme] = useState(() => {
    return localStorage.getItem('isDefaultTheme') === 'true';
  });

  // Apply Dark/Light
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Apply Glass
  useEffect(() => {
    const root = window.document.documentElement;
    if (isGlassMode) {
      root.classList.add('glass-mode');
      localStorage.setItem('glassMode', 'true');
    } else {
      root.classList.remove('glass-mode');
      localStorage.setItem('glassMode', 'false');
    }
  }, [isGlassMode]);

  // Apply Hue & Default Theme
  useEffect(() => {
    const root = window.document.documentElement;
    
    if (isDefaultTheme) {
      root.classList.add('theme-default');
      // Neutral Blue/Slate for Default
      root.style.setProperty('--theme-hue', 220); 
      root.style.setProperty('--theme-sat', '0%'); // Kill saturation for background
    } else {
      root.classList.remove('theme-default');
      root.style.setProperty('--theme-hue', themeHue);
      root.style.setProperty('--theme-sat', '91%'); // Restore saturation
    }

    localStorage.setItem('themeHue', themeHue);
    localStorage.setItem('isDefaultTheme', isDefaultTheme);
  }, [themeHue, isDefaultTheme]);

  // Actions
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleGlassMode = () => setIsGlassMode(!isGlassMode);
  
  const updateHue = (hue) => {
    setIsDefaultTheme(false); // Disable default if user picks a color
    setThemeHue(hue);
  };

  const setNeutralTheme = () => {
    setIsDefaultTheme(true);
  };

  return (
    <ThemeContext.Provider value={{ 
      isDarkMode, toggleTheme, 
      isGlassMode, toggleGlassMode,
      themeHue, setThemeHue: updateHue,
      isDefaultTheme, setNeutralTheme
    }}>
      {children}
    </ThemeContext.Provider>
  );
};