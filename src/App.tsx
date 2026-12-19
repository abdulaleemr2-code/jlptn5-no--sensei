/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { FuriganaProvider } from './context/FuriganaContext';
import { SessionGuardProvider, useSessionGuard } from './context/SessionGuardContext';
import { Header, ActiveTab } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { AuthScreen } from './components/AuthScreen';
import { ExitGuardModal } from './components/ExitGuardModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { HomeModule } from './components/HomeModule';

// Lazy-load secondary modules so initial bundle stays smaller and faster
const KanaModule = lazy(() =>
  import('./components/KanaModule').then((m) => ({ default: m.KanaModule }))
);
const KanjiModule = lazy(() =>
  import('./components/KanjiModule').then((m) => ({ default: m.KanjiModule }))
);
const VocabModule = lazy(() =>
  import('./components/VocabModule').then((m) => ({ default: m.VocabModule }))
);
const GrammarModule = lazy(() =>
  import('./components/GrammarModule').then((m) => ({ default: m.GrammarModule }))
);
const DokkaiModule = lazy(() =>
  import('./components/DokkaiModule').then((m) => ({ default: m.DokkaiModule }))
);
const ListeningModule = lazy(() =>
  import('./components/ListeningModule').then((m) => ({ default: m.ListeningModule }))
);
const MockTestModule = lazy(() =>
  import('./components/MockTestModule').then((m) => ({ default: m.MockTestModule }))
);
const AIEngineModule = lazy(() =>
  import('./components/AIEngineModule').then((m) => ({ default: m.AIEngineModule }))
);
const ProfileView = lazy(() =>
  import('./components/ProfileView').then((m) => ({ default: m.ProfileView }))
);

const VALID_TABS: ReadonlySet<ActiveTab> = new Set<ActiveTab>([
  'home',
  'kana',
  'kanji',
  'vocab',
  'grammar',
  'dokkai',
  'listening',
  'mock_test',
  'ai_engine',
  'profile',
]);

function readTabFromHash(): ActiveTab {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim() as ActiveTab;
  return VALID_TABS.has(raw) ? raw : 'home';
}

const MainAppLayout: React.FC = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { theme } = useTheme();
  const { guardedAction, activeSession, requestExit } = useSessionGuard();
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => readTabFromHash());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const navigateToTab = useCallback((newTab: ActiveTab, pushHistory = true) => {
    setActiveTab(newTab);
    if (pushHistory && typeof window !== 'undefined') {
      const targetHash = `#${newTab}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ tab: newTab }, document.title, targetHash);
        } catch {
          window.location.hash = newTab;
        }
      }
    }
  }, []);

  const handleTabChange = useCallback(
    (newTab: ActiveTab) => {
      if (newTab === activeTab) return;
      guardedAction(() => {
        navigateToTab(newTab, true);
      });
    },
    [activeTab, guardedAction, navigateToTab]
  );

  // Ensure initial URL reflects active tab on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const initialHash = `#${activeTab}`;
    if (window.location.hash !== initialHash) {
      try {
        window.history.replaceState({ tab: activeTab }, document.title, initialHash);
      } catch {
        // ignore
      }
    }
  }, []);

  // Sync browser Back/Forward and manual hash edits while respecting Exit Guard
  useEffect(() => {
    const handleHashOrPop = (event: PopStateEvent | HashChangeEvent) => {
      const nextTab = readTabFromHash();
      if (nextTab === activeTab) return;
      if (activeSession) {
        // Keep current tab hash intact; Exit Guard modal intercepts exit.
        // On popstate, SessionGuardContext already pushed a guard entry, so replace it
        // instead of pushing a duplicate history entry.
        try {
          const guardState = { ...(window.history.state || {}), sessionGuard: true, tab: activeTab };
          if (event.type === 'popstate') {
            window.history.replaceState(guardState, document.title, `#${activeTab}`);
          } else {
            window.history.pushState(guardState, document.title, `#${activeTab}`);
          }
        } catch {
          // ignore
        }
        requestExit(() => {
          navigateToTab(nextTab, true);
        });
        return;
      }
      setActiveTab(nextTab);
    };

    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, [activeTab, activeSession, requestExit, navigateToTab]);

  // 1. Initial loading state while verifying stored session at backend
  if (isLoading) {
    return (
      <div className="min-h-screen h-full w-full bg-stone-900 flex flex-col items-center justify-center p-6 text-center select-none overflow-x-hidden">
        <div className="relative">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center text-white text-4xl font-extrabold shadow-2xl shadow-rose-900/50 animate-pulse border border-rose-400/30">
            五
          </div>
          <div className="absolute -inset-1 rounded-3xl bg-rose-500/20 blur-sm -z-10 animate-ping" />
        </div>
        <h2 className="mt-5 text-white font-extrabold text-2xl tracking-tight">
          JLPT N5 <span className="text-rose-500">Master</span>
        </h2>
        <p className="text-stone-400 text-xs mt-1.5 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Restoring saved learner data from backend...
        </p>
      </div>
    );
  }

  // 2. If not logged in, show Login & Sign Up screen first
  if (!isAuthenticated || !user) {
    return <AuthScreen />;
  }

  const moduleFallback = (
    <div
      className={`rounded-3xl border p-12 text-center space-y-3 transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}
    >
      <div className="w-9 h-9 border-4 border-rose-600 border-t-transparent rounded-full animate-spin mx-auto" />
      <p className={`text-sm font-semibold ${theme.textPrimary}`}>Loading module...</p>
    </div>
  );

  // 3. User authenticated: show full application dashboard with active theme
  return (
    <div className={`min-h-screen h-full w-full min-w-full ${theme.bgClass} ${theme.textPrimary} font-sans flex flex-col selection:bg-rose-500 selection:text-white transition-colors duration-300 overflow-x-hidden`}>
      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Suspense fallback={moduleFallback}>
          {activeTab === 'home' && (
            <HomeModule onNavigate={(tab) => handleTabChange(tab)} />
          )}
          {activeTab === 'kana' && <KanaModule />}
          {activeTab === 'kanji' && <KanjiModule />}
          {activeTab === 'vocab' && <VocabModule />}
          {activeTab === 'grammar' && <GrammarModule />}
          {activeTab === 'dokkai' && <DokkaiModule />}
          {activeTab === 'listening' && <ListeningModule />}
          {activeTab === 'mock_test' && (
            <MockTestModule onNavigateHome={() => handleTabChange('home')} />
          )}
          {activeTab === 'ai_engine' && <AIEngineModule />}
          {activeTab === 'profile' && (
            <ProfileView onOpenAuthModal={() => setIsAuthModalOpen(true)} />
          )}
        </Suspense>
      </main>

      {/* Footer */}
      <footer className={`border-t mt-12 py-8 transition-colors duration-300 w-full ${theme.cardClass} ${theme.borderClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-md bg-rose-600 text-white font-bold flex items-center justify-center text-[10px]">
              五
            </span>
            <span className={`font-bold ${theme.textPrimary}`}>JLPT N5 Master</span>
            <span>— 103 Kanji • 800 Vocab • 85 Grammar Points</span>
          </div>

          <div className="flex items-center gap-4">
            <span>Theme: {theme.name} ({theme.japanese})</span>
            <span>•</span>
            <span>Strict Desu/Masu Japanese</span>
            <span>•</span>
            <span>読解 Dokkai Exercises</span>
          </div>

          <div className="text-stone-400">
            JEES / Japan Foundation N5 Standard
          </div>
        </div>
      </footer>

      {/* Authentication & User Payload Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      {/* Session Exit Confirmation Guard Dialog */}
      <ExitGuardModal />

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <FuriganaProvider>
        <AuthProvider>
          <SessionGuardProvider>
            <MainAppLayout />
          </SessionGuardProvider>
        </AuthProvider>
      </FuriganaProvider>
    </ThemeProvider>
  );
}
