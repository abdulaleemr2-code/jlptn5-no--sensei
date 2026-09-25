import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Mail, 
  Lock, 
  User as UserIcon, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  BookOpen, 
  Languages, 
  FileText, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Eye,
  EyeOff
} from 'lucide-react';

export const AuthScreen: React.FC = () => {
  const { 
    loginWithEmail, 
    signupWithEmail, 
    loginWithGoogle, 
    loginWithApple, 
    loginAsDemo,
    authError 
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formValidation, setFormValidation] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormValidation(null);

    if (!email.trim() || !email.includes('@')) {
      setFormValidation('Please enter a valid email address.');
      return;
    }

    if (password.length < 4) {
      setFormValidation('Password must be at least 4 characters.');
      return;
    }

    setIsSubmitting(true);
    if (mode === 'signup') {
      await signupWithEmail(email, password, name);
    } else {
      await loginWithEmail(email, password);
    }
    setIsSubmitting(false);
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    await loginAsDemo();
    setIsSubmitting(false);
  };

  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    await loginWithGoogle();
    setIsSubmitting(false);
  };

  const handleAppleLogin = async () => {
    setIsSubmitting(true);
    await loginWithApple();
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen h-full w-full min-w-full bg-stone-900 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden overflow-x-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-rose-600/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl pointer-events-none" />
      
      {/* Subtle Japanese watermark */}
      <div className="absolute right-6 bottom-4 select-none opacity-5 text-white font-jp text-9xl font-black pointer-events-none">
        合格
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center z-10 px-4">
        {/* Brand Logo & Kanji Seal */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white font-bold text-3xl shadow-lg shadow-rose-900/40 mb-4 border border-rose-400/30">
          五
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          JLPT N5 <span className="text-rose-500">Master</span>
        </h1>
        <p className="mt-2 text-sm text-stone-400 font-medium">
          日本語能力試験N5 • Core Pedagogical AI Engine & Flashcards
        </p>
      </div>

      {/* Main Auth Card */}
      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">
        <div className="bg-stone-800/90 backdrop-blur-xl py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-stone-700/70">
          
          {/* Tab Selector: Login vs Sign Up */}
          <div className="flex rounded-xl bg-stone-900/80 p-1 mb-6 border border-stone-700/50">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setFormValidation(null);
              }}
              className={`w-1/2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'login'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Sign In (ログイン)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setFormValidation(null);
              }}
              className={`w-1/2 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'signup'
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              Create Account (新規登録)
            </button>
          </div>

          {/* Quick Demo Account Button */}
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={isSubmitting}
            className="w-full mb-5 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 group"
          >
            <Sparkles className="w-4 h-4 text-amber-400 group-hover:rotate-12 transition-transform" />
            <span>1-Click Demo Login (Kenji Tanaka)</span>
          </button>

          {/* Error Banner */}
          {(authError || formValidation) && (
            <div className="mb-4 p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{formValidation || authError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kenji Tanaka"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white placeholder-stone-500 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="learner@jlptn5.app"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white placeholder-stone-500 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white placeholder-stone-500 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-stone-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:bg-stone-700 text-white font-bold text-sm transition-all shadow-md shadow-rose-900/50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{mode === 'login' ? 'Sign In to JLPT N5 Master' : 'Create Free Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Social OAuth Options */}
          <div className="mt-6">
            <div className="relative flex py-2 items-center">
              <div className="grow border-t border-stone-700"></div>
              <span className="shrink mx-3 text-[11px] text-stone-500 uppercase font-bold tracking-wider">
                Or Continue With
              </span>
              <div className="grow border-t border-stone-700"></div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 px-3 py-2.5 bg-stone-900 border border-stone-700 hover:border-stone-600 rounded-xl text-xs font-semibold text-stone-200 hover:bg-stone-850 transition-colors"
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
                onClick={handleAppleLogin}
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 px-3 py-2.5 bg-black border border-stone-700 hover:border-stone-500 rounded-xl text-xs font-semibold text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 170 170">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.66-7.85-11.91-14.42-6.53-10.12-11.66-21.78-15.39-34.98-3.73-13.2-5.59-25.26-5.59-36.19 0-14.7 3.58-27.18 10.74-37.44 7.16-10.26 16.5-15.45 28.02-15.58 4.9.13 10.42 1.44 16.56 3.93 6.13 2.49 10.13 3.79 12 3.88 1.48-.13 5.48-1.44 12-3.93 6.53-2.49 12-3.69 16.42-3.6 12.33.64 22.38 5.4 30.15 14.28-10.74 6.53-16.03 15.53-15.86 27 .22 9.07 3.79 16.74 10.71 23 6.92 6.26 15.02 9.68 24.31 10.26-2.12 6.53-4.68 13.06-7.68 19.59zM119.22 31.42c0-7.39 2.68-14.46 8.04-21.2 5.36-6.74 12.18-10.74 20.46-12 0 .97.05 1.95.14 2.94.1 1 .14 1.83.14 2.5 0 7.39-2.73 14.54-8.19 21.46-5.46 6.92-12.33 10.82-20.59 11.7-.13-1.63-.19-3.43-.19-5.4z" />
                </svg>
                Apple ID
              </button>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-700/60 text-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-stone-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Progress & streak data are securely stored at backend & restored on reload
            </span>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3 text-stone-400 text-xs">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/40 border border-stone-800">
            <Layers className="w-4 h-4 text-rose-500" />
            <span>103 N5 Kanji Cards</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/40 border border-stone-800">
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span>Pitch Accent Vocab</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/40 border border-stone-800">
            <Languages className="w-4 h-4 text-blue-500" />
            <span>Grammar & Pitfalls</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-stone-800/40 border border-stone-800">
            <FileText className="w-4 h-4 text-emerald-500" />
            <span>Dokkai Reading Practice</span>
          </div>
        </div>
      </div>
    </div>
  );
};
