// buat context data theme

import React, { createContext, useContext, useMemo, useState } from 'react';
import { DARK_THEME, LIGHT_THEME } from '../constants/theme';

type ThemeMode = 'light' | 'dark';
type AppTheme = typeof LIGHT_THEME | typeof DARK_THEME;

type ThemeContextType = {
  isDarkMode: boolean;
  theme: AppTheme;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const setThemeMode = (mode: ThemeMode) => {
    setIsDarkMode(mode === 'dark');
  };

  const theme = useMemo<AppTheme>(() => {
    return isDarkMode ? DARK_THEME : LIGHT_THEME;
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider
      value={{
        isDarkMode,
        theme,
        toggleTheme,
        setThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }

  return context;
}