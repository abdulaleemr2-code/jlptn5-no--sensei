import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  UserProfile,
  ProgressTracker,
  ListeningScoreEntry,
  MockTestHistoryEntry,
  SrsItemType,
  SrsReviewItem,
} from '../types';
import { applySm2Review, buildSrsKey, queueMissedSrsItem, Sm2Quality } from '../utils/srs';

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
    listening_scores: {},
    listeningScores: [],
    mockTestHistory: [],
    srsQueue: {},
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
  recordListeningScore: (exerciseId: string, score: number, total: number) => void;
  recordMockTestResult: (entry: MockTestHistoryEntry) => void;
  queueMissedItem: (itemId: string, itemType: SrsItemType) => void;
  reviewSrsItem: (itemType: SrsItemType, itemId: string, quality: Sm2Quality) => void;
  resetProgress: () => void;
  resetStreakToDayOne: () => Promise<boolean>;
  updateStreakCount: (streak: number) => Promise<boolean>;
  getUserPayloadJSON: () => string;
}

const LEGACY_TOKEN_KEY = 'jlpt_n5_session_token';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);
  // Session token lives strictly in memory (never localStorage/sessionStorage).
  const sessionTokenRef = useRef<string | null>(null);
  const latestUserRef = useRef<UserProfile | null>(null);
  latestUserRef.current = user;

  const buildAuthHeaders = useCallback((includeJson = false): Record<string, string> => {
    const headers: Record<string, string> = {
      'X-Requested-With': 'XMLHttpRequest',
    };
    if (includeJson) {
      headers['Content-Type'] = 'application/json';
    }
    if (sessionTokenRef.current) {
      headers['Authorization'] = `Bearer ${sessionTokenRef.current}`;
    }
    return headers;
  }, []);

  const clearClientSession = useCallback(() => {
    sessionTokenRef.current = null;
    try {
      localStorage.removeItem(LEGACY_TOKEN_KEY);
    } catch {
      // ignore storage errors
    }
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  // Helper: sync progress to backend storage
  const syncToBackend = useCallback(async (updatedTracker: ProgressTracker, streak?: number) => {
    try {
      const response = await fetch('/api/auth/sync', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(true),
        body: JSON.stringify({
          progress_tracker: updatedTracker,
          streak_count: streak,
        }),
      });
      if (response.status === 401) {
        clearClientSession();
      }
    } catch (err) {
      console.warn('Failed to sync progress to backend:', err);
    }
  }, [buildAuthHeaders, clearClientSession]);

  // Verify HttpOnly session cookie (or clean legacy localStorage token) on app load/reload
  useEffect(() => {
    const verifyStoredSession = async () => {
      try {
        try {
          localStorage.removeItem(LEGACY_TOKEN_KEY);
        } catch {
          // ignore
        }

        const response = await fetch('/api/auth/me', {
          credentials: 'include',
          headers: buildAuthHeaders(false),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.user) {
            if (typeof data.token === 'string') {
              sessionTokenRef.current = data.token;
            }
            setUser(data.user);
            setIsAuthenticated(true);
          } else {
            clearClientSession();
          }
        } else {
          clearClientSession();
        }
      } catch (err) {
        console.error('Session verification failed:', err);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    verifyStoredSession();
  }, [buildAuthHeaders, clearClientSession]);

  const loginWithEmail = async (email: string, pass: string): Promise<boolean> => {
    setAuthError(null);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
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

      sessionTokenRef.current = typeof data.token === 'string' ? data.token : null;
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
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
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

      sessionTokenRef.current = typeof data.token === 'string' ? data.token : null;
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
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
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

      sessionTokenRef.current = typeof data.token === 'string' ? data.token : null;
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
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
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

      sessionTokenRef.current = typeof data.token === 'string' ? data.token : null;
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
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(false),
      });
    } catch {
      // ignore network error during logout
    } finally {
      clearClientSession();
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

  const commitTrackerChange = (updater: (current: ProgressTracker) => ProgressTracker) => {
    const currentProfile = latestUserRef.current || GUEST_USER;
    const updatedTracker = updater(currentProfile.progress_tracker);
    const updatedUser: UserProfile = {
      ...currentProfile,
      progress_tracker: updatedTracker,
    };
    latestUserRef.current = updatedUser;
    setUser(updatedUser);
    syncToBackend(updatedTracker, currentProfile.streak_count);
  };

  const recordListeningScore = (exerciseId: string, score: number, total: number) => {
    commitTrackerChange((tracker) => {
      const nowIso = new Date().toISOString();
      const today = nowIso.split('T')[0];
      const entry: ListeningScoreEntry = {
        id: `ls_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        exercise_id: exerciseId,
        score,
        total,
        date: today,
        timestamp: nowIso,
      };
      return {
        ...tracker,
        listening_scores: {
          ...(tracker.listening_scores || {}),
          [exerciseId]: { score, total, date: today },
        },
        listeningScores: [entry, ...(tracker.listeningScores || [])].slice(0, 100),
      };
    });
  };

  const recordMockTestResult = (entry: MockTestHistoryEntry) => {
    commitTrackerChange((tracker) => ({
      ...tracker,
      mockTestHistory: [entry, ...(tracker.mockTestHistory || [])].slice(0, 50),
    }));
  };

  const queueMissedItem = (itemId: string, itemType: SrsItemType) => {
    if (!itemId) return;
    commitTrackerChange((tracker) => ({
      ...tracker,
      srsQueue: queueMissedSrsItem(tracker.srsQueue, itemId, itemType),
    }));
  };

  const reviewSrsItem = (itemType: SrsItemType, itemId: string, quality: Sm2Quality) => {
    const currentProfile = latestUserRef.current || GUEST_USER;
    const key = buildSrsKey(itemType, itemId);
    if (!currentProfile.progress_tracker.srsQueue?.[key]) return;
    commitTrackerChange((tracker) => {
      const currentQueue: Record<string, SrsReviewItem> = {
        ...(tracker.srsQueue || {}),
      };
      const existing = currentQueue[key];
      if (!existing) return tracker;
      currentQueue[key] = applySm2Review(existing, quality);
      return {
        ...tracker,
        srsQueue: currentQueue,
      };
    });
  };

  const resetProgress = () => {
    const currentProfile = user || GUEST_USER;
    const resetTracker: ProgressTracker = {
      mastered_kanji: [],
      mastered_vocab: [],
      completed_grammar: [],
      dokkai_scores: {},
      listening_scores: {},
      listeningScores: [],
      mockTestHistory: [],
      srsQueue: {},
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
      const response = await fetch('/api/auth/reset-streak', {
        method: 'POST',
        credentials: 'include',
        headers: buildAuthHeaders(true),
        body: JSON.stringify({ streak_count: sanitizedStreak }),
      });
      if (response.status === 401) {
        clearClientSession();
        return false;
      }
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.user) {
          setUser(data.user);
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
        recordListeningScore,
        recordMockTestResult,
        queueMissedItem,
        reviewSrsItem,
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
