import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  X, 
  Check, 
  Copy, 
  RefreshCw, 
  Mail, 
  Key, 
  LogOut, 
  ShieldCheck, 
  Award,
  Layers,
  BookOpen,
  Languages,
  FileText
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { 
    user, 
    loginWithEmail, 
    signupWithEmail, 
    loginWithGoogle, 
    loginWithApple, 
    logout, 
    getUserPayloadJSON,
    resetProgress 
  } = useAuth();

  const [mode, setMode] = useState<'profile' | 'login' | 'signup'>('profile');
  const [emailInput, setEmailInput] = useState(user.email);
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState(user.name);
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) {
      showNotification('Please enter a valid email address.');
      return;
    }
    if (mode === 'signup') {
      await signupWithEmail(emailInput, passwordInput, nameInput);
      showNotification('Account created successfully!');
    } else {
      await loginWithEmail(emailInput, passwordInput);
      showNotification('Signed in successfully!');
    }
    setMode('profile');
  };

  const handleGoogleAuth = async () => {
    await loginWithGoogle();
    showNotification('Connected via Google OAuth');
    setMode('profile');
  };

  const handleAppleAuth = async () => {
    await loginWithApple();
    showNotification('Connected via Apple ID');
    setMode('profile');
  };

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(getUserPayloadJSON());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showNotification('User Schema Payload copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-stone-200 shadow-2xl overflow-hidden transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold text-sm">
              N5
            </div>
            <div>
              <h2 className="font-bold text-stone-900 leading-tight">
                {mode === 'profile' ? 'Learner Profile & Authentication' : mode === 'login' ? 'Sign In to JLPT N5 Master' : 'Create JLPT N5 Master Account'}
              </h2>
              <p className="text-xs text-stone-500">
                User Payload Schema & Progress Tracker
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-800 text-xs px-6 py-2 flex items-center justify-between font-medium">
            <span>{notification}</span>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
          </div>
        )}

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-6">
          {mode === 'profile' ? (
            <>
              {/* Profile Overview Card */}
              <div className="bg-stone-50 rounded-xl p-5 border border-stone-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-rose-100 border-2 border-rose-200 flex items-center justify-center text-rose-700 font-extrabold text-lg">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-stone-900 text-base">{user.name}</h3>
                        <span className="px-2 py-0.5 text-[11px] font-bold bg-rose-600 text-white rounded-full">
                          JLPT {user.jlpt_level}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500">{user.email}</p>
                      <p className="text-[11px] text-stone-400 font-mono mt-0.5">ID: {user.user_id}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {user.auth_provider === 'google' ? 'Google OAuth' : user.auth_provider === 'apple' ? 'Apple ID' : 'Verified Email'}
                    </span>
                  </div>
                </div>

                {/* Progress Tracker Metrics */}
                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-stone-200">
                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Kanji</span>
                      <Layers className="w-3.5 h-3.5 text-rose-600" />
                    </div>
                    <div className="text-lg font-bold text-stone-900">
                      {user.progress_tracker.mastered_kanji.length} <span className="text-xs font-normal text-stone-400">/ 103</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Vocab</span>
                      <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div className="text-lg font-bold text-stone-900">
                      {user.progress_tracker.mastered_vocab.length} <span className="text-xs font-normal text-stone-400">/ 55+</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Grammar</span>
                      <Languages className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <div className="text-lg font-bold text-stone-900">
                      {user.progress_tracker.completed_grammar.length} <span className="text-xs font-normal text-stone-400">/ 12+</span>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-stone-200">
                    <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                      <span>Dokkai Passed</span>
                      <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="text-lg font-bold text-stone-900">
                      {Object.keys(user.progress_tracker.dokkai_scores).length} <span className="text-xs font-normal text-stone-400">tests</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* User Payload Schema Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-rose-600" />
                    User Payload Schema (JSON)
                  </label>
                  <button
                    onClick={handleCopyJSON}
                    className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 px-2 py-1 rounded bg-rose-50 border border-rose-200 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Schema'}</span>
                  </button>
                </div>
                <div className="relative">
                  <pre className="p-4 bg-stone-900 text-stone-100 rounded-xl text-xs font-mono overflow-x-auto max-h-56 leading-relaxed border border-stone-800">
                    {getUserPayloadJSON()}
                  </pre>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMode('login')}
                    className="px-3 py-1.5 rounded-lg border border-stone-300 text-stone-700 text-xs font-medium hover:bg-stone-50 transition-colors"
                  >
                    Switch Account
                  </button>
                  <button
                    onClick={resetProgress}
                    className="px-3 py-1.5 rounded-lg border border-stone-200 text-stone-500 text-xs font-medium hover:text-red-600 hover:bg-red-50 transition-colors flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reset Progress
                  </button>
                </div>

                <button
                  onClick={logout}
                  className="px-4 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Login / Sign Up Form */}
              <form onSubmit={handleEmailAuth} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Kenji Tanaka"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="learner@jlptn5.app"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition-colors shadow-sm shadow-rose-200"
                >
                  {mode === 'signup' ? 'Create Free Account' : 'Sign In with Email'}
                </button>
              </form>

              {/* Divider */}
              <div className="relative flex py-2 items-center">
                <div className="grow border-t border-stone-200"></div>
                <span className="shrink mx-4 text-xs text-stone-400 uppercase font-semibold">Or continue with</span>
                <div className="grow border-t border-stone-200"></div>
              </div>

              {/* OAuth Providers */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleGoogleAuth}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-stone-300 rounded-xl text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.89c2.28-2.1 3.65-5.18 3.65-9.15z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.89-3.05c-1.08.72-2.45 1.16-4.04 1.16-3.11 0-5.74-2.11-6.68-4.96H1.21v3.15C3.26 21.41 7.33 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.32 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.21C.44 8.16 0 9.97 0 12s.44 3.84 1.21 5.39l4.11-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.59 1.21 6.61l4.11 3.15c.94-2.85 3.57-4.96 6.68-4.96z"
                    />
                  </svg>
                  Google OAuth
                </button>

                <button
                  type="button"
                  onClick={handleAppleAuth}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 border border-stone-800 bg-stone-900 rounded-xl text-xs font-semibold text-white hover:bg-stone-800 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.66-7.85-11.91-14.42-6.53-10.12-11.66-21.78-15.39-34.98-3.73-13.2-5.59-25.26-5.59-36.19 0-14.7 3.58-27.18 10.74-37.44 7.16-10.26 16.5-15.45 28.02-15.58 4.9.13 10.42 1.44 16.56 3.93 6.13 2.49 10.13 3.79 12 3.88 1.48-.13 5.48-1.44 12-3.93 6.53-2.49 12-3.69 16.42-3.6 12.33.64 22.38 5.4 30.15 14.28-10.74 6.53-16.03 15.53-15.86 27 .22 9.07 3.79 16.74 10.71 23 6.92 6.26 15.02 9.68 24.31 10.26-2.12 6.53-4.68 13.06-7.68 19.59zM119.22 31.42c0-7.39 2.68-14.46 8.04-21.2 5.36-6.74 12.18-10.74 20.46-12 0 .97.05 1.95.14 2.94.1 1 .14 1.83.14 2.5 0 7.39-2.73 14.54-8.19 21.46-5.46 6.92-12.33 10.82-20.59 11.7-.13-1.63-.19-3.43-.19-5.4z" />
                  </svg>
                  Apple ID
                </button>
              </div>

              {/* Toggle Login / Signup */}
              <div className="text-center text-xs text-stone-500 pt-2">
                {mode === 'login' ? (
                  <span>
                    Don't have an account yet?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('signup')}
                      className="text-rose-600 font-bold hover:underline"
                    >
                      Sign Up
                    </button>
                  </span>
                ) : (
                  <span>
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="text-rose-600 font-bold hover:underline"
                    >
                      Sign In
                    </button>
                  </span>
                )}
                {' • '}
                <button
                  type="button"
                  onClick={() => setMode('profile')}
                  className="text-stone-600 font-semibold hover:underline"
                >
                  View Current Profile
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
