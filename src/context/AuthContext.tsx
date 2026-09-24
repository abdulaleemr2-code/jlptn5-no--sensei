import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, ProgressTracker } from '../types';

const GUEST_USER: UserProfile = {
  user_id: 'usr_guest',
  email: '',
  name: 'Learner',
  jlpt_level: 'N5',
  progress_tracker: {
    mastered_kanji: [],
    mastered_vocab: [],
    completed_grammar: [],
    dokkai_scores: {},
  },
  streak_count: 1,
  last_active_date: new Date().toISOString().split('T')[0],
  auth_provider: 'email',
};

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  isLoading: boolean;
  authError: string | null;
  loginWithEmail: (email: string, pass: string) => Promise<boolean>;
  signupWithEmail: (email: string, pass: string, name?: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  loginWithApple: () => Promise<boolean>;
  loginAsDemo: () => Promise<boolean>;
  logout: () => Promise<void>;
  toggleKanjiMastered: (kanjiId: string) => void;
  toggleVocabMastered: (vocabId: string) => void;
  toggleGrammarCompleted: (grammarId: string) => void;
  recordDokkaiScore: (exerciseId: string, score: number, total: number) => void;
  resetProgress: () => void;
  resetStreakToDayOne: () => Promise<boolean>;
  updateStreakCount: (streak: number) => Promise<boolean>;
  getUserPayloadJSON: () => string;
}

const TOKEN_KEY = 'jlpt_n5_session_token';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Helper: sync progress to backend storage
  const syncToBackend = useCallback(async (updatedTracker: ProgressTracker, streak?: number) => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) return;

      await fetch('/api/auth/sync', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          progress_tracker: updatedTracker,
          streak_count: streak,
        }),
      });
    } catch (err) {
      console.warn('Failed to sync progress to backend:', err);
    }
  }, []);

  // Check stored session at backend on app load/reload
  useEffect(() => {
    const verifyStoredSession = async () => {
      try {
        const storedToken = localStorage.getItem(TOKEN_KEY);
        if (!storedToken) {
          setIsLoading(false);
          setIsAuthenticated(false);
          return;
        }

        // Call backend /api/auth/me to automatically log in with stored data
        const response = await fetch('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user) {
            setUser(data.user);
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem(TOKEN_KEY);
            setIsAuthenticated(false);
          }
        } else {
          // Token invalid or expired at backend
          localStorage.removeItem(TOKEN_KEY);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Session verification failed:', err);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    verifyStoredSession();
  }, []);

  const loginWithEmail = async (email: string, pass: string): Promise<boolean> => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: pass,
          auth_provider: 'email',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setAuthError(data.error || 'Failed to sign in.');
        return false;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      return true;
    } catch (err: any) {
      setAuthError(err.message || 'Server communication error.');
      return false;
    }
  };

  const signupWithEmail = async (email: string, pass: string, name?: string): Promise<boolean> => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: pass,
          name: name || email.split('@')[0],
          auth_provider: 'email',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setAuthError(data.error || 'Registration failed.');
        return false;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      return true;
    } catch (err: any) {
      setAuthError(err.message || 'Server communication error.');
      return false;
    }
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'google.student@gmail.com',
          name: 'Google Learner',
          auth_provider: 'google',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setAuthError(data.error || 'Google login failed.');
        return false;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      return true;
    } catch (err: any) {
      setAuthError(err.message || 'Server connection error.');
      return false;
    }
  };

  const loginWithApple = async (): Promise<boolean> => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'apple.learner@icloud.com',
          name: 'Apple Learner',
          auth_provider: 'apple',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        setAuthError(data.error || 'Apple login failed.');
        return false;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setIsAuthenticated(true);
      return true;
    } catch (err: any) {
      setAuthError(err.message || 'Server connection error.');
      return false;
    }
  };

  const loginAsDemo = async (): Promise<boolean> => {
    return loginWithEmail('learner@jlptn5.app', 'password123');
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch {
      // ignore
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const toggleKanjiMastered = (kanjiId: string) => {
    const currentProfile = user || GUEST_USER;
    const current = currentProfile.progress_tracker.mastered_kanji;
    const exists = current.includes(kanjiId);
    const updatedList = exists ? current.filter((id) => id !== kanjiId) : [...current, kanjiId];
    const updatedTracker: ProgressTracker = {
      ...currentProfile.progress_tracker,
      mastered_kanji: updatedList,
    };
    const updatedUser = {
      ...currentProfile,
      progress_tracker: updatedTracker,
    };
    setUser(updatedUser);
    syncToBackend(updatedTracker, currentProfile.streak_count);
  };

  const toggleVocabMastered = (vocabId: string) => {
    const currentProfile = user || GUEST_USER;
    const current = currentProfile.progress_tracker.mastered_vocab;
    const exists = current.includes(vocabId);
    const updatedList = exists ? current.filter((id) => id !== vocabId) : [...current, vocabId];
    const updatedTracker: ProgressTracker = {
      ...currentProfile.progress_tracker,
      mastered_vocab: updatedList,
    };
    const updatedUser = {
      ...currentProfile,
      progress_tracker: updatedTracker,
    };
    setUser(updatedUser);
    syncToBackend(updatedTracker, currentProfile.streak_count);
  };

  const toggleGrammarCompleted = (grammarId: string) => {
    const currentProfile = user || GUEST_USER;
    const current = currentProfile.progress_tracker.completed_grammar;
    const exists = current.includes(grammarId);
    const updatedList = exists ? current.filter((id) => id !== grammarId) : [...current, grammarId];
    const updatedTracker: ProgressTracker = {
      ...currentProfile.progress_tracker,
      completed_grammar: updatedList,
    };
    const updatedUser = {
      ...currentProfile,
      progress_tracker: updatedTracker,
    };
    setUser(updatedUser);
    syncToBackend(updatedTracker, currentProfile.streak_count);
  };

  const recordDokkaiScore = (exerciseId: string, score: number, total: number) => {
    const currentProfile = user || GUEST_USER;
    const today = new Date().toISOString().split('T')[0];
    const updatedTracker: ProgressTracker = {
      ...currentProfile.progress_tracker,
      dokkai_scores: {
        ...currentProfile.progress_tracker.dokkai_scores,
        [exerciseId]: { score, total, date: today },
      },
    };
    const updatedUser = {
      ...currentProfile,
      progress_tracker: updatedTracker,
    };
    setUser(updatedUser);
    syncToBackend(updatedTracker, currentProfile.streak_count);
  };

  const resetProgress = () => {
    const currentProfile = user || GUEST_USER;
    const resetTracker: ProgressTracker = {
      mastered_kanji: [],
      mastered_vocab: [],
      completed_grammar: [],
      dokkai_scores: {},
    };
    const updatedUser = {
      ...currentProfile,
      progress_tracker: resetTracker,
      streak_count: 1,
    };
    setUser(updatedUser);
    syncToBackend(resetTracker, 1);
  };

  const updateStreakCount = async (newStreak: number): Promise<boolean> => {
    const currentProfile = user || GUEST_USER;
    const sanitizedStreak = Math.max(1, Math.round(newStreak));
    const today = new Date().toISOString().split('T')[0];
    const updatedUser = {
      ...currentProfile,
      streak_count: sanitizedStreak,
      last_active_date: today,
    };
    setUser(updatedUser);

    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {
        const response = await fetch('/api/auth/reset-streak', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ streak_count: sanitizedStreak }),
        });
        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user) {
            setUser(data.user);
          }
        }
      }
      return true;
    } catch (err) {
      console.warn('Failed to update streak on server:', err);
      return false;
    }
  };

  const resetStreakToDayOne = async (): Promise<boolean> => {
    return updateStreakCount(1);
  };

  const getUserPayloadJSON = () => {
    const currentProfile = user || GUEST_USER;
    return JSON.stringify(
      {
        user_id: currentProfile.user_id,
        email: currentProfile.email,
        name: currentProfile.name,
        jlpt_level: currentProfile.jlpt_level,
        progress_tracker: currentProfile.progress_tracker,
        streak_count: currentProfile.streak_count,
      },
      null,
      2
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user: user || GUEST_USER,
        isAuthenticated,
        isLoading,
        authError,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        loginWithApple,
        loginAsDemo,
        logout,
        toggleKanjiMastered,
        toggleVocabMastered,
        toggleGrammarCompleted,
        recordDokkaiScore,
        resetProgress,
        resetStreakToDayOne,
        updateStreakCount,
        getUserPayloadJSON,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
