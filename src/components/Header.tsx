import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme, THEMES, ThemeId } from '../context/ThemeContext';
import { 
  Home,
  BookOpen, 
  Sparkles, 
  Flame, 
  User, 
  Layers, 
  FileText, 
  Languages, 
  ShieldCheck,
  Palette,
  Check,
  Award,
  Headphones
} from 'lucide-react';

export type ActiveTab = 'home' | 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening' | 'mock_test' | 'ai_engine' | 'profile';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAuthModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenAuthModal,
}) => {
  const { user, isAuthenticated } = useAuth();
  const { themeId, theme, setThemeId } = useTheme();
  const [isThemePickerOpen, setIsThemePickerOpen] = useState<boolean>(false);

  const navItems = [
    { id: 'home' as const, label: 'Home ホーム', icon: Home },
    { id: 'kanji' as const, label: 'Kanji 漢字', icon: Layers, count: '103' },
    { id: 'vocab' as const, label: 'Vocab 語彙', icon: BookOpen, count: '800' },
    { id: 'grammar' as const, label: 'Grammar 文法', icon: Languages, count: '85' },
    { id: 'dokkai' as const, label: 'Reading 読解', icon: FileText, count: 'Dokkai' },
    { id: 'listening' as const, label: 'Listening 聴解', icon: Headphones, count: 'Chōkai' },
    { id: 'mock_test' as const, label: 'Mock Tests 模試', icon: Award, badge: 'Tests & Drills' },
    { id: 'ai_engine' as const, label: 'AI Engine', icon: Sparkles, badge: 'AI' },
  ];

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b shadow-xs transition-colors duration-300 ${theme.headerClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center text-white font-bold text-xl shadow-sm shadow-rose-200">
              五
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`font-extrabold tracking-tight text-lg ${theme.textPrimary}`}>
                  JLPT N5 <span className="text-rose-600">Master</span>
                </span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-rose-50 text-rose-700 rounded-full border border-rose-200">
                  N5 Fluent
                </span>
              </div>
              <p className={`text-xs hidden sm:block ${theme.textSecondary}`}>
                All 103 Kanji • 800 Vocab • 85 Grammar
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-xs'
                      : theme.isDark
                      ? 'text-stone-300 hover:text-white hover:bg-stone-800/80'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                  {'count' in item && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : theme.isDark
                          ? 'bg-stone-800 text-stone-300'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                  {'badge' in item && item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Theme Switcher, Streak & Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Theme Selector Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setIsThemePickerOpen(!isThemePickerOpen)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  theme.isDark
                    ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
                    : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200 shadow-2xs'
                }`}
                title="Change background theme color"
              >
                <Palette className="w-3.5 h-3.5 text-rose-500" />
                <span className="hidden sm:inline">{theme.japanese}</span>
                <span
                  className="w-2.5 h-2.5 rounded-full border border-stone-400/40 shrink-0"
                  style={{ backgroundColor: theme.previewColor }}
                />
              </button>

              {/* Theme Picker Dropdown */}
              {isThemePickerOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsThemePickerOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-xl p-2 z-50 animate-in fade-in zoom-in-95">
                    <div className="text-[11px] font-bold text-stone-500 dark:text-stone-400 px-2 py-1 uppercase tracking-wider">
                      Background Theme
                    </div>
                    <div className="space-y-1 mt-1">
                      {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                        const t = THEMES[id];
                        const isSelected = themeId === id;
                        return (
                          <button
                            key={id}
                            onClick={() => {
                              setThemeId(id);
                              setIsThemePickerOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                              isSelected
                                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                                : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className="w-4 h-4 rounded-full border border-stone-300 dark:border-stone-600 shadow-2xs"
                                style={{ backgroundColor: t.previewColor }}
                              />
                              <span>{t.name}</span>
                              <span className="text-[10px] text-stone-400">
                                ({t.japanese})
                              </span>
                            </div>
                            {isSelected && <Check className="w-3.5 h-3.5 text-rose-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Daily Streak */}
            <div 
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold shadow-2xs"
              title="Daily active study streak"
            >
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce" />
              <span>{user?.streak_count || 1}d</span>
            </div>

            {/* Profile / Auth Button */}
            <button
              onClick={onOpenAuthModal}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                activeTab === 'profile'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : theme.isDark
                  ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
                  : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200 shadow-2xs'
              }`}
            >
              <User className="w-4 h-4 text-stone-400" />
              <span className="hidden sm:inline max-w-[100px] truncate">
                {isAuthenticated && user ? user.name : 'Sign In'}
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden overflow-x-auto py-2 gap-1.5 border-t border-stone-200/50 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs whitespace-nowrap font-semibold transition-all shrink-0 ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs'
                    : theme.isDark
                    ? 'bg-stone-800 text-stone-300'
                    : 'bg-white/80 text-stone-700 border border-stone-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
