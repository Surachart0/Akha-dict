import React, { createContext, useContext, useState, useEffect } from 'react';
import { WordEntry, AppSettings, ThemeColors } from '../types';
import { THEMES } from '../constants';
import { SQL_DATA } from '../database';

interface AppContextType {
  words: WordEntry[];
  settings: AppSettings;
  currentTheme: ThemeColors;
  favorites: number[];
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  toggleFavorite: (id: number) => void;
  getWordOfTheDay: () => WordEntry | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'Akha Traditional',
  fontFamily: '"Sarabun", sans-serif',
  fontSizeScale: 1,
  language: 'th',
  showWordOfTheDay: true,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [words] = useState<WordEntry[]>(SQL_DATA);
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('akha_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('akha_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('akha_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('akha_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev: number[]) => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const getWordOfTheDay = () => {
    if (words.length === 0) return null;
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const index = seed % words.length;
    return words[index];
  };

  const currentTheme = THEMES[settings.theme] || THEMES['Akha Traditional'];

  return (
    <AppContext.Provider value={{ words, settings, currentTheme, favorites, updateSettings, toggleFavorite, getWordOfTheDay }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};