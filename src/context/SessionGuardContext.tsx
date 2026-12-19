import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {
  SessionType,
  SessionModule,
  GuardActionCode,
  GuardModalAction,
  StandardExitGuard,
  MockExamExitGuard,
  SessionGuardInterceptPayload,
} from '../types';

export interface ActiveSession {
  session_id: string;
  session_type: SessionType;
  module: SessionModule;
  total_questions: number;
  completed_questions: number;
  elapsed_seconds: number;
  state: 'active' | 'paused';
  exit_guard?: StandardExitGuard | MockExamExitGuard;
  // Optional callbacks for custom lifecycle handling
  onDiscardAndExit?: () => void;
  onPauseAndExit?: () => void;
  onSubmitEarly?: () => void;
  onResume?: () => void;
}

export interface ModalConfig {
  title: string;
  message: string;
  actions: GuardModalAction[];
}

interface SessionGuardContextType {
  activeSession: ActiveSession | null;
  isGuardModalOpen: boolean;
  modalConfig: ModalConfig | null;
  lastInterceptPayload: SessionGuardInterceptPayload | null;
  registerSession: (session: ActiveSession) => void;
  updateSessionProgress: (completed: number, elapsed: number, state?: 'active' | 'paused') => void;
  clearSession: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  requestExit: (onConfirmCallback?: () => void) => boolean; // Returns true if exit was intercepted
  guardedAction: (action: () => void) => void;
  handleActionClick: (actionCode: GuardActionCode) => void;
  closeGuardModal: () => void;
}

const SessionGuardContext = createContext<SessionGuardContextType | undefined>(undefined);

export const SessionGuardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [isGuardModalOpen, setIsGuardModalOpen] = useState<boolean>(false);
  const [pendingExitCallback, setPendingExitCallback] = useState<(() => void) | null>(null);
  const [lastInterceptPayload, setLastInterceptPayload] = useState<SessionGuardInterceptPayload | null>(null);

  // Keep a ref so event listeners always see latest session without re-attaching
  const activeSessionRef = useRef<ActiveSession | null>(null);
  activeSessionRef.current = activeSession;

  const pendingExitCallbackRef = useRef<(() => void) | null>(null);
  pendingExitCallbackRef.current = pendingExitCallback;

  // Build the dynamic modal config according to Mode A vs Mode B or embedded payload exit_guard
  const getModalConfig = (session: ActiveSession): ModalConfig => {
    // If embedded payload exit_guard is present, prioritize it
    if (session.exit_guard) {
      if ('options' in session.exit_guard && Array.isArray(session.exit_guard.options)) {
        const eg = session.exit_guard as MockExamExitGuard;
        return {
          title: eg.modal_title || "Leave Full Mock Exam?",
          message: eg.modal_body || "Exiting will pause your official exam timer. You can save and resume later, or submit your current answers.",
          actions: eg.options.map((opt) => ({
            label: opt.label,
            type: opt.action === 'CANCEL_AND_RESUME' ? 'cancel' : opt.action === 'PAUSE_AND_SAVE' ? 'primary' : 'secondary',
            action_code: opt.action === 'PAUSE_AND_SAVE' ? 'PAUSE_AND_EXIT' : opt.action === 'SUBMIT_FINAL' ? 'SUBMIT_EARLY' : 'RESUME',
          })),
        };
      }

      const eg = session.exit_guard as StandardExitGuard;
      return {
        title: eg.modal_title || "Quit Active Practice Session?",
        message: eg.modal_body || "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
        actions: [
          {
            label: eg.confirm_button_label || "Quit Quiz",
            type: "destructive",
            action_code: "DISCARD_AND_EXIT",
          },
          {
            label: eg.cancel_button_label || "Continue Practice",
            type: "cancel",
            action_code: "RESUME",
          },
        ],
      };
    }

    if (session.session_type === 'mock_exam') {
      // Mode B: Official Full-Length JLPT N5 Mock Exam
      return {
        title: "Leave Mock Exam?",
        message: "Exiting will pause your exam session. You can resume your attempt later from your dashboard or submit your score as is.",
        actions: [
          {
            label: "Pause & Exit",
            type: "primary",
            action_code: "PAUSE_AND_EXIT",
          },
          {
            label: "Submit Exam Now",
            type: "secondary",
            action_code: "SUBMIT_EARLY",
          },
          {
            label: "Resume Exam",
            type: "cancel",
            action_code: "RESUME",
          },
        ],
      };
    }

    // Mode A: Practice Quizzes & Drills (Kanji, Kana, Vocab, Grammar, Reading, Listening)
    return {
      title: "Quit Practice Session?",
      message: "Your progress in this practice drill will not be saved. Are you sure you want to exit?",
      actions: [
        {
          label: "Quit Session",
          type: "destructive",
          action_code: "DISCARD_AND_EXIT",
        },
        {
          label: "Continue Practice",
          type: "cancel",
          action_code: "RESUME",
        },
      ],
    };
  };

  const modalConfig = activeSession ? getModalConfig(activeSession) : null;

  // Register an active session and prime history state
  const registerSession = useCallback((session: ActiveSession) => {
    setActiveSession(session);
    // Push dummy history entry so browser Back triggers popstate before leaving
    try {
      window.history.pushState(
        { ...(window.history.state || {}), sessionGuard: true, sessionId: session.session_id },
        document.title,
        window.location.hash || undefined
      );
    } catch {
      // ignore
    }
  }, []);

  const updateSessionProgress = useCallback((completed: number, elapsed: number, state?: 'active' | 'paused') => {
    setActiveSession((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        completed_questions: completed,
        elapsed_seconds: elapsed,
        state: state || prev.state,
      };
    });
  }, []);

  const clearSession = useCallback(() => {
    setActiveSession(null);
    setIsGuardModalOpen(false);
    setPendingExitCallback(null);
  }, []);

  const pauseSession = useCallback(() => {
    setActiveSession((prev) => (prev ? { ...prev, state: 'paused' } : null));
    if (activeSessionRef.current?.onResume) {
      // Let parent know if needed
    }
  }, []);

  const resumeSession = useCallback(() => {
    setActiveSession((prev) => (prev ? { ...prev, state: 'active' } : null));
    setIsGuardModalOpen(false);
    setPendingExitCallback(null);
    if (activeSessionRef.current?.onResume) {
      activeSessionRef.current.onResume();
    }
  }, []);

  // Intercept exit event, freeze active session timer, and trigger modal
  const triggerInterceptModal = useCallback((targetCallback?: () => void) => {
    const current = activeSessionRef.current;
    if (!current) return false;

    // 1. Freeze session state to 'paused'
    setActiveSession((prev) => (prev ? { ...prev, state: 'paused' } : null));
    if (targetCallback) {
      setPendingExitCallback(() => targetCallback);
    }

    // 2. Generate Schema 1 router intercepted payload
    const cfg = getModalConfig(current);
    const payload: SessionGuardInterceptPayload = {
      event: "ROUTER_NAVIGATION_INTERCEPTED",
      active_session: {
        session_id: current.session_id,
        session_type: current.session_type,
        module: current.module,
        total_questions: current.total_questions,
        completed_questions: current.completed_questions,
        elapsed_seconds: current.elapsed_seconds,
        state: "paused",
      },
      modal_config: cfg,
    };

    setLastInterceptPayload(payload);
    // Also store to sessionStorage for persistence and auditability
    try {
      sessionStorage.setItem('last_navigation_intercept', JSON.stringify(payload));
    } catch {
      // ignore
    }

    // 3. Open Exit Confirmation Dialog
    setIsGuardModalOpen(true);
    return true;
  }, []);

  const requestExit = useCallback((onConfirmCallback?: () => void): boolean => {
    if (!activeSessionRef.current) {
      if (onConfirmCallback) onConfirmCallback();
      return false;
    }
    return triggerInterceptModal(onConfirmCallback);
  }, [triggerInterceptModal]);

  const guardedAction = useCallback((action: () => void) => {
    if (!activeSessionRef.current) {
      action();
    } else {
      triggerInterceptModal(action);
    }
  }, [triggerInterceptModal]);

  // Execute chosen action from the dialog
  const handleActionClick = useCallback((actionCode: GuardActionCode) => {
    const current = activeSessionRef.current;
    const pendingCb = pendingExitCallbackRef.current;

    switch (actionCode) {
      case 'RESUME':
        // Resume session
        resumeSession();
        break;

      case 'DISCARD_AND_EXIT':
        // Clears active drill state and routes to Module Dashboard
        if (current?.onDiscardAndExit) {
          current.onDiscardAndExit();
        }
        clearSession();
        if (pendingCb) {
          pendingCb();
        }
        break;

      case 'PAUSE_AND_EXIT':
        // Saves state to local/cloud database and routes to Dashboard
        if (current?.onPauseAndExit) {
          current.onPauseAndExit();
        }
        clearSession();
        if (pendingCb) {
          pendingCb();
        }
        break;

      case 'SUBMIT_EARLY':
        // Evaluates current responses and routes to Score Summary Page
        if (current?.onSubmitEarly) {
          current.onSubmitEarly();
        }
        clearSession();
        break;

      default:
        resumeSession();
    }
  }, [resumeSession, clearSession]);

  const closeGuardModal = useCallback(() => {
    resumeSession();
  }, [resumeSession]);

  // 1. Browser Tab / Window Close Guard (beforeunload)
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (activeSessionRef.current) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // 2. Browser History Navigation Guard (popstate)
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (activeSessionRef.current) {
        // Prevent immediate navigation by pushing state back
        try {
          window.history.pushState(
            { sessionGuard: true },
            document.title,
            window.location.hash || undefined
          );
        } catch {
          // ignore
        }
        triggerInterceptModal();
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [triggerInterceptModal]);

  // 3. Desktop / Web Keyboard Shortcuts (Escape, Alt + Left Arrow, Cmd/Ctrl + [)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeSessionRef.current) return;

      const isEscape = e.key === 'Escape';
      const isAltLeft = e.altKey && e.key === 'ArrowLeft';
      const isCmdBracket = (e.metaKey || e.ctrlKey) && e.key === '[';

      if (isEscape || isAltLeft || isCmdBracket) {
        e.preventDefault();
        e.stopPropagation();
        triggerInterceptModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [triggerInterceptModal]);

  return (
    <SessionGuardContext.Provider
      value={{
        activeSession,
        isGuardModalOpen,
        modalConfig,
        lastInterceptPayload,
        registerSession,
        updateSessionProgress,
        clearSession,
        pauseSession,
        resumeSession,
        requestExit,
        guardedAction,
        handleActionClick,
        closeGuardModal,
      }}
    >
      {children}
    </SessionGuardContext.Provider>
  );
};

export const useSessionGuard = () => {
  const context = useContext(SessionGuardContext);
  if (!context) {
    throw new Error('useSessionGuard must be used within a SessionGuardProvider');
  }
  return context;
};
