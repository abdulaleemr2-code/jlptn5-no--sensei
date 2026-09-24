import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeId = 'washi' | 'stone' | 'sakura' | 'matcha' | 'indigo' | 'sumi';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  japanese: string;
  bgClass: string;
  cardClass: string;
  borderClass: string;
  headerClass: string;
  textPrimary: string;
  textSecondary: string;
  accentClass: string;
  isDark: boolean;
  previewColor: string;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  washi: {
    id: 'washi',
    name: 'Washi Cream',
    japanese: '和紙',
    bgClass: 'bg-[#FBF9F5]',
    cardClass: 'bg-white',
    borderClass: 'border-[#EAE3D9]',
    headerClass: 'bg-[#FBF9F5]/90 border-[#EAE3D9]',
    textPrimary: 'text-stone-900',
    textSecondary: 'text-stone-600',
    accentClass: 'from-amber-600 to-rose-600',
    isDark: false,
    previewColor: '#F7F3EB',
  },
  stone: {
    id: 'stone',
    name: 'Stone Neutral',
    japanese: '石庭',
    bgClass: 'bg-stone-100',
    cardClass: 'bg-white',
    borderClass: 'border-stone-200',
    headerClass: 'bg-white/90 border-stone-200',
    textPrimary: 'text-stone-900',
    textSecondary: 'text-stone-600',
    accentClass: 'from-rose-600 to-red-600',
    isDark: false,
    previewColor: '#E7E5E4',
  },
  sakura: {
    id: 'sakura',
    name: 'Sakura Blush',
    japanese: '桜色',
    bgClass: 'bg-[#FFF6F7]',
    cardClass: 'bg-white',
    borderClass: 'border-rose-100',
    headerClass: 'bg-white/90 border-rose-100',
    textPrimary: 'text-stone-900',
    textSecondary: 'text-stone-600',
    accentClass: 'from-rose-500 to-pink-500',
    isDark: false,
    previewColor: '#FDE8EB',
  },
  matcha: {
    id: 'matcha',
    name: 'Matcha Green',
    japanese: '抹茶',
    bgClass: 'bg-[#F2F7F2]',
    cardClass: 'bg-white',
    borderClass: 'border-emerald-100',
    headerClass: 'bg-white/90 border-emerald-100',
    textPrimary: 'text-stone-900',
    textSecondary: 'text-stone-600',
    accentClass: 'from-emerald-600 to-teal-600',
    isDark: false,
    previewColor: '#DCFCE7',
  },
  indigo: {
    id: 'indigo',
    name: 'Indigo Night',
    japanese: '藍染',
    bgClass: 'bg-[#0B1329]',
    cardClass: 'bg-[#131F3F]',
    borderClass: 'border-[#1E305C]',
    headerClass: 'bg-[#0B1329]/95 border-[#1E305C]',
    textPrimary: 'text-white',
    textSecondary: 'text-slate-300',
    accentClass: 'from-blue-500 to-indigo-500',
    isDark: true,
    previewColor: '#1E293B',
  },
  sumi: {
    id: 'sumi',
    name: 'Sumi Charcoal',
    japanese: '墨黒',
    bgClass: 'bg-[#121214]',
    cardClass: 'bg-[#1B1B1F]',
    borderClass: 'border-stone-800',
    headerClass: 'bg-[#121214]/95 border-stone-800',
    textPrimary: 'text-stone-100',
    textSecondary: 'text-stone-400',
    accentClass: 'from-rose-600 to-orange-600',
    isDark: true,
    previewColor: '#27272A',
  },
};

interface ThemeContextType {
  themeId: ThemeId;
  theme: ThemeConfig;
  setThemeId: (id: ThemeId) => void;
}

const THEME_STORAGE_KEY = 'jlpt_n5_theme_id';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId;
    return saved && THEMES[saved] ? saved : 'washi';
  });

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem(THEME_STORAGE_KEY, id);
  };

  const theme = THEMES[themeId] || THEMES.washi;

  return (
    <ThemeContext.Provider value={{ themeId, theme, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
};
