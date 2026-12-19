import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme, THEMES, ThemeId } from '../context/ThemeContext';
import { useFurigana, FuriganaMode } from '../context/FuriganaContext';
import { PWAInstallButton } from './PWAInstallButton';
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
  Headphones,
  SpellCheck
} from 'lucide-react';

export type ActiveTab = 'home' | 'kana' | 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening' | 'mock_test' | 'ai_engine' | 'profile';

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
  const { furiganaMode, setFuriganaMode, cycleFuriganaMode } = useFurigana();
  const [isThemePickerOpen, setIsThemePickerOpen] = useState<boolean>(false);

  const navItems = [
    { id: 'home' as const, label: 'Home', jpLabel: 'ホーム', icon: Home },
    { id: 'kana' as const, label: 'Kana', jpLabel: '仮名', icon: SpellCheck, count: '104' },
    { id: 'kanji' as const, label: 'Kanji', jpLabel: '漢字', icon: Layers, count: '103' },
    { id: 'vocab' as const, label: 'Vocab', jpLabel: '語彙', icon: BookOpen, count: '800' },
    { id: 'grammar' as const, label: 'Grammar', jpLabel: '文法', icon: Languages, count: '85' },
    { id: 'dokkai' as const, label: 'Reading', jpLabel: '読解', icon: FileText, count: 'Dokkai' },
    { id: 'listening' as const, label: 'Listening', jpLabel: '聴解', icon: Headphones, count: 'Chōkai' },
    { id: 'mock_test' as const, label: 'Mock Tests', jpLabel: '模試', icon: Award, badge: 'Tests & Drills' },
    { id: 'ai_engine' as const, label: 'AI Engine', icon: Sparkles, badge: 'AI' },
  ];

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b shadow-xs transition-colors duration-300 w-full overflow-visible ${theme.headerClass}`}>
      <div className="w-full max-w-7xl mx-auto px-2.5 sm:px-4 lg:px-8">
        {/* Top Header Row: Brand & Profile/Theme Controls */}
        <div className="flex items-center justify-between min-h-[3.75rem] py-2 sm:py-2.5 gap-1.5 sm:gap-4 w-full">
          {/* Brand */}
          <div
            className="flex items-center gap-1.5 sm:gap-3 cursor-pointer select-none shrink-0 py-0.5"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-sm shadow-rose-200/50 shrink-0">
              五
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className={`font-extrabold tracking-tight text-base sm:text-xl leading-normal shrink-0 ${theme.textPrimary}`}>
                  JLPT N5 <span className="text-rose-600">Master</span>
                </span>
                <span className={`hidden sm:inline-flex px-2 py-0.5 text-xs font-semibold rounded-full border shrink-0 ${
                  theme.isDark
                    ? 'bg-rose-950/60 text-rose-300 border-rose-800/70'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}>
                  N5 Fluent
                </span>
              </div>
              <p className={`text-xs hidden sm:block leading-tight mt-0.5 ${theme.textSecondary}`}>
                All 103 Kanji • 800 Vocab • 85 Grammar
              </p>
            </div>
          </div>

          {/* Right Action: Global Furigana Toggle, Theme Switcher, Streak & Profile */}
          <div className="flex items-center gap-1 sm:gap-2 shrink min-w-0 justify-end">
            {/* Global Furigana Mode Toggle (Always | Hover | Hide) */}
            <div
              className={`hidden md:flex items-center p-0.5 rounded-xl border shrink-0 ${
                theme.isDark
                  ? 'bg-stone-800 border-stone-700'
                  : 'bg-stone-100 border-stone-200'
              }`}
              role="group"
              aria-label="Global Furigana Mode"
              title="Global Furigana Display Mode"
            >
              <span className={`px-1.5 text-[10px] font-bold uppercase tracking-wider select-none ${
                theme.isDark ? 'text-stone-400' : 'text-stone-500'
              }`}>
                ふり
              </span>
              {(['always', 'hover', 'hide'] as FuriganaMode[]).map((mode) => {
                const isSelected = furiganaMode === mode;
                const label = mode === 'always' ? 'Always' : mode === 'hover' ? 'Hover' : 'Hide';
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFuriganaMode(mode)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-rose-600 text-white shadow-2xs font-bold'
                        : theme.isDark
                        ? 'text-stone-300 hover:text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Compact Mobile Furigana Cycle Button */}
            <button
              type="button"
              onClick={cycleFuriganaMode}
              className={`md:hidden flex items-center gap-1 px-2 py-1.5 rounded-xl text-[11px] font-bold border shrink-0 transition-all ${
                furiganaMode === 'always'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : theme.isDark
                  ? 'bg-stone-800 text-stone-200 border-stone-700'
                  : 'bg-white text-stone-700 border-stone-200'
              }`}
              title={`Furigana: ${furiganaMode} (tap to cycle)`}
            >
              <span className="font-jp">あ</span>
              <span className="capitalize">{furiganaMode}</span>
            </button>

            {/* Theme Selector Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setIsThemePickerOpen(!isThemePickerOpen)}
                className={`flex items-center gap-1 px-1.5 sm:px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all shrink-0 ${
                  theme.isDark
                    ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
                    : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200 shadow-2xs'
                }`}
                title="Change background theme color"
              >
                <Palette className="w-3.5 h-3.5 text-rose-500 shrink-0" />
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
                  <div className={`absolute right-0 mt-2 w-56 rounded-2xl border shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 ${theme.cardClass} ${theme.borderClass}`}>
                    <div className={`text-[11px] font-bold px-2 py-1 uppercase tracking-wider ${theme.isDark ? 'text-slate-400' : 'text-stone-500'}`}>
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
                                : theme.id === 'indigo'
                                ? 'text-slate-200 hover:bg-[#1E305C]/70'
                                : theme.isDark
                                ? 'text-stone-300 hover:bg-stone-800'
                                : 'text-stone-700 hover:bg-stone-100'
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

            {/* In-App PWA Install Button */}
            <PWAInstallButton />

            {/* Daily Streak */}
            <div 
              className={`flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2.5 py-1.5 rounded-xl border text-xs font-semibold shadow-2xs shrink-0 ${
                theme.isDark
                  ? 'bg-amber-950/40 border-amber-800/60 text-amber-300'
                  : 'bg-amber-50 border-amber-200 text-amber-800'
              }`}
              title="Daily active study streak"
            >
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce shrink-0" />
              <span className="inline-block shrink-0 font-bold">{user?.streak_count || 1}d</span>
            </div>

            {/* Profile / Auth Button */}
            <button
              onClick={onOpenAuthModal}
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border shrink min-w-0 max-w-[125px] xs:max-w-[150px] sm:max-w-none ${
                activeTab === 'profile'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                  : theme.isDark
                  ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
                  : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200 shadow-2xs'
              }`}
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-stone-400 shrink-0" />
              <span className="truncate min-w-0 text-xs sm:text-sm font-medium">
                {isAuthenticated && user ? user.name : 'Sign In'}
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </button>
          </div>
        </div>

        {/* Unified Navigation Bar Container (Full Width, Consistent Across All Screens) */}
        <nav
          aria-label="Main Navigation"
          className={`flex items-center justify-start gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-2 w-full border-t transition-colors duration-300 ${
            theme.isDark ? 'border-stone-800' : 'border-stone-200/60'
          }`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 select-none whitespace-nowrap ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-xs'
                    : theme.isDark
                    ? 'bg-stone-800/80 hover:bg-stone-700/80 text-stone-200 border border-stone-700/70'
                    : 'bg-white/80 hover:bg-stone-100/80 text-stone-700 border border-stone-200/80 shadow-2xs'
                }`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                
                {/* 1. Explicit English Label (Home, Kanji, Vocab, etc.) */}
                <span className="shrink-0 font-semibold inline-block whitespace-nowrap">
                  {item.label}
                </span>

                {/* 2. Explicit Japanese Kanji/Hiragana (ホーム, 漢字, 語彙, etc.) */}
                {'jpLabel' in item && item.jpLabel && (
                  <span
                    className={`text-[11px] sm:text-xs font-jp shrink-0 whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-rose-100'
                        : theme.isDark
                        ? 'text-gray-300'
                        : 'text-stone-500'
                    }`}
                  >
                    {item.jpLabel}
                  </span>
                )}

                {/* 3. Item Count Badge (103, 800, 85, etc.) */}
                {'count' in item && item.count && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold shrink-0 whitespace-nowrap ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : theme.isDark
                        ? 'bg-stone-700 text-stone-200'
                        : 'bg-stone-200/90 text-stone-700'
                    }`}
                  >
                    {item.count}
                  </span>
                )}

                {/* 4. Special Feature Badge (Tests & Drills, AI) */}
                {'badge' in item && item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 whitespace-nowrap border ${
                      theme.isDark
                        ? 'bg-amber-950/70 text-amber-300 border-amber-800/80'
                        : 'bg-amber-100 text-amber-800 border-amber-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
