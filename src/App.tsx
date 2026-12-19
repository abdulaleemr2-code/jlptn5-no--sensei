/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { FuriganaProvider } from './context/FuriganaContext';
import { SessionGuardProvider, useSessionGuard } from './context/SessionGuardContext';
import { Header, ActiveTab } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { AuthScreen } from './components/AuthScreen';
import { ExitGuardModal } from './components/ExitGuardModal';
import { HomeModule } from './components/HomeModule';
import { KanaModule } from './components/KanaModule';
import { KanjiModule } from './components/KanjiModule';
import { VocabModule } from './components/VocabModule';
import { GrammarModule } from './components/GrammarModule';
import { DokkaiModule } from './components/DokkaiModule';
import { ListeningModule } from './components/ListeningModule';
import { MockTestModule } from './components/MockTestModule';
import { AIEngineModule } from './components/AIEngineModule';
import { ProfileView } from './components/ProfileView';

const MainAppLayout: React.FC = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { theme } = useTheme();
  const { guardedAction } = useSessionGuard();
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const handleTabChange = (newTab: ActiveTab) => {
    if (newTab === activeTab) return;
    guardedAction(() => {
      setActiveTab(newTab);
    });
  };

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
