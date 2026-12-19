import React, { createContext, useContext, useState, useEffect } from 'react';

export type FuriganaMode = 'always' | 'hover' | 'hide';

interface FuriganaContextType {
  furiganaMode: FuriganaMode;
  setFuriganaMode: (mode: FuriganaMode) => void;
  cycleFuriganaMode: () => void;
}

const FURIGANA_STORAGE_KEY = 'jlpt_n5_furigana_mode';

const FuriganaContext = createContext<FuriganaContextType | undefined>(undefined);

export const FuriganaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [furiganaMode, setFuriganaModeState] = useState<FuriganaMode>(() => {
    try {
      const saved = localStorage.getItem(FURIGANA_STORAGE_KEY);
      if (saved === 'always' || saved === 'hover' || saved === 'hide') {
        return saved;
      }
      if (saved === 'visible') return 'always';
      if (saved === 'hidden') return 'hide';
    } catch {
      // ignore storage access issues
    }
    return 'always';
  });

  const setFuriganaMode = (mode: FuriganaMode) => {
    setFuriganaModeState(mode);
    try {
      localStorage.setItem(FURIGANA_STORAGE_KEY, mode);
    } catch {
      // ignore storage access issues
    }
  };

  const cycleFuriganaMode = () => {
    setFuriganaModeState((prev) => {
      const next: FuriganaMode = prev === 'always' ? 'hover' : prev === 'hover' ? 'hide' : 'always';
      try {
        localStorage.setItem(FURIGANA_STORAGE_KEY, next);
      } catch {
        // ignore storage access issues
      }
      return next;
    });
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.furiganaMode = furiganaMode;
  }, [furiganaMode]);

  return (
    <FuriganaContext.Provider value={{ furiganaMode, setFuriganaMode, cycleFuriganaMode }}>
      {children}
    </FuriganaContext.Provider>
  );
};

export const useFurigana = (): FuriganaContextType => {
  const ctx = useContext(FuriganaContext);
  if (!ctx) {
    return {
      furiganaMode: 'always',
      setFuriganaMode: () => {},
      cycleFuriganaMode: () => {},
    };
  }
  return ctx;
};
