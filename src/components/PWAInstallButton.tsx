import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useTheme } from '../context/ThemeContext';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { theme } = useTheme();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
        title="Install JLPT N5 Master app"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
            theme.isDark
              ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-700'
              : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200 shadow-2xs'
          }`}
          title="Install on iPhone or iPad"
        >
          <Share className="w-3.5 h-3.5 text-rose-500 shrink-0" />
          <span className="hidden sm:inline">Install</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
            <div className={`w-full max-w-sm rounded-2xl border p-6 shadow-2xl space-y-4 ${theme.cardClass} ${theme.borderClass}`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-base font-extrabold ${theme.textPrimary}`}>
                  Install on iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className={`p-1 rounded-lg ${theme.textSecondary}`}
                  aria-label="Close install instructions"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-sm leading-relaxed ${theme.textSecondary}`}>
                1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
