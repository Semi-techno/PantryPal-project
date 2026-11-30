import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import logoImg from '../assets/logo.png';
import { supabase, isSupabaseConfigured } from '../utils/supabaseClient.js';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function LoginPage({ onLogin, onBack, initialMode = 'login' }) {
  // false = Sign In form, true = Create Account form.
  const [isSignUp, setIsSignUp] = useState(initialMode === 'register');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  // Registration fields
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [registerErrors, setRegisterErrors] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: '',
  });

  // idle | submitting | success
  const [status, setStatus] = useState('idle');
  const [authError, setAuthError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const switchMode = (signUp) => {
    setIsSignUp(signUp);
    setStatus('idle');
    setAuthError('');
    setErrors({ email: '', password: '' });
    setRegisterErrors({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeTerms: '',
    });
  };

  const clearError = (field) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));

  const validate = () => {
    const next = { email: '', password: '' };

    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!isValidEmail(email.trim())) {
      next.email = 'Enter a valid email address.';
    }

    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }

    setErrors(next);
    return !next.email && !next.password;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;
    if (!validate()) return;
    setAuthError('');

    setStatus('submitting');

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        setStatus('success');
        setTimeout(() => onLogin?.(data?.user), 500);
      } catch (err) {
        setStatus('idle');
        setAuthError(err.message || 'Gagal masuk. Periksa kembali email dan password Anda.');
      }
    } else {
      // Simulated sign-in flow fallback when Supabase is not configured yet.
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => onLogin?.(), 700);
      }, 900);
    }
  };

  const handleGuestDemo = () => {
    setEmail('guest@pantrypal.app');
    setPassword('OptimalNutrition2026');
    setAuthError('');
    setErrors({ email: '', password: '' });
    // Instant demo: pass demo credentials / profile into onLogin
    onLogin?.({ email: 'guest@pantrypal.app', name: 'Guest Explorer' });
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    if (!isSupabaseConfigured || !supabase) {
      setAuthError('Koneksi Supabase belum aktif. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env');
      return;
    }

    try {
      setGoogleLoading(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (err) {
      setGoogleLoading(false);
      setAuthError(err.message || 'Gagal menghubungkan ke Google.');
    }
  };

  const clearRegisterError = (field) =>
    setRegisterErrors((prev) => (prev[field] ? { ...prev, [field]: '' } : prev));

  const validateRegister = () => {
    const next = {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeTerms: '',
    };

    if (!fullName.trim()) {
      next.fullName = 'Your full name is required.';
    }
    if (!email.trim()) {
      next.email = 'Email address is required.';
    } else if (!isValidEmail(email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!password) {
      next.password = 'Password is required.';
    } else if (password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (!confirmPassword) {
      next.confirmPassword = 'Please confirm your password.';
    } else if (confirmPassword !== password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    if (!agreeTerms) {
      next.agreeTerms = 'Please accept the terms to start your 14-day trial.';
    }

    setRegisterErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const buildTrialPayload = () => {
    const now = new Date();
    const trialEnd = new Date(now);
    trialEnd.setDate(trialEnd.getDate() + 14);
    return {
      name: fullName.trim(),
      email: email.trim(),
      isTrialActive: true,
      trialStartDate: now.toISOString(),
      trialEndDate: trialEnd.toISOString(),
      plan: 'free_trial',
    };
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;
    if (!validateRegister()) return;
    setAuthError('');

    setStatus('submitting');
    const trialPayload = buildTrialPayload();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              ...trialPayload,
            },
          },
        });
        if (error) throw error;
        setStatus('success');
        setTimeout(() => onLogin?.(data?.user || trialPayload), 500);
      } catch (err) {
        setStatus('idle');
        setAuthError(err.message || 'Gagal mendaftarkan akun baru.');
      }
    } else {
      // Simulated account creation fallback
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => onLogin?.(trialPayload), 700);
      }, 900);
    }
  };

  const trialEndLabel = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  })();

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen flex flex-col justify-center items-center py-6 sm:py-8">
      <main className="w-full">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Micro Bar / System Header */}
            <header className="flex items-center justify-between pb-4 sm:pb-6 mb-6 sm:mb-8 border-b border-outline-variant/30">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-surface-container-lowest p-1.5 flex items-center justify-center shadow-sm border border-outline-variant/30">
                  <img
                    alt="Pantry Pal Logo"
                    className="w-full h-full object-contain"
                    src={logoImg}
                  />
                </div>
                <span className="font-space-grotesk text-headline-sm uppercase tracking-wider text-inverse-surface font-bold">
                  PANTRY PAL
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 text-on-surface-variant text-xs sm:text-label-md">
                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-outline-variant/50 bg-surface-container-low hover:bg-surface-container text-on-surface font-medium transition-colors"
                  >
                    <Icon name="arrow_back" className="text-[15px]" />
                    <span>Back to home</span>
                  </button>
                )}
              </div>
            </header>

            {/* Main Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: High-Performance Editorial Narrative & Telemetry */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-inverse-surface text-white rounded-2xl p-6 sm:p-10 relative overflow-hidden shadow-xl border border-white/5">
                {/* Ambient decorative vector glow */}
                <div className="absolute -right-24 -top-24 w-96 h-96 bg-volt/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -left-16 bottom-0 w-80 h-80 bg-volt/5 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 space-y-7">
                  {/* Hero Headline & Identity */}
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-surface-container-lowest rounded-2xl p-2.5 flex items-center justify-center shadow-lg border border-white/20">
                      <img
                        alt="Pantry Pal Emblem"
                        className="w-full h-full object-contain"
                        src={logoImg}
                      />
                    </div>
                    <h1 className="font-space-grotesk text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight max-w-xl">
                      Eat smarter, waste zero, track nutrients.
                    </h1>
                    <p className="text-white text-sm sm:text-base leading-relaxed max-w-lg">
                      Organize your daily fuel with surgical precision. Synchronize your pantry
                      inventory, stop spoilage before it happens, and balance daily nutrition
                      effortlessly.
                    </p>
                  </div>

                  {/* Telemetry Live Dashboard Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {/* Metric 1 */}
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 space-y-2 border border-white/10">
                      <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                        <span>Macro Balance</span>
                        <Icon name="donut_large" className="text-volt text-[18px]" />
                      </div>
                      <div className="font-space-grotesk text-2xl font-bold text-volt">94%</div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-volt h-full w-[94%]" />
                      </div>
                      <div className="text-xs text-white/80 pt-0.5">Optimal nutrition ratio</div>
                    </div>

                    {/* Metric 2 */}
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 space-y-2 border border-white/10">
                      <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                        <span>Fresh Produce</span>
                        <Icon name="eco" className="text-volt text-[18px]" />
                      </div>
                      <div className="font-space-grotesk text-2xl font-bold text-white">8 Items</div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-white h-full w-[80%]" />
                      </div>
                      <div className="text-xs text-white/80 pt-0.5">Peak freshness window</div>
                    </div>

                    {/* Metric 3 */}
                    <div className="bg-white/5 backdrop-blur-md rounded-xl p-4 space-y-2 border border-white/10">
                      <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                        <span>Zero-Waste</span>
                        <Icon name="local_fire_department" className="text-volt text-[18px]" />
                      </div>
                      <div className="font-space-grotesk text-2xl font-bold text-volt">14 Days</div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-volt h-full w-[100%]" />
                      </div>
                      <div className="text-xs text-white/80 pt-0.5">Continuous active streak</div>
                    </div>
                  </div>
                </div>

                {/* Editorial Proof / Clean Testimonial */}
                <div className="relative z-10 pt-6 mt-8 bg-white/5 rounded-xl p-5 border border-white/10">
                  <div className="flex items-start gap-3.5">
                    <Icon
                      name="format_quote"
                      className="text-volt text-[28px] shrink-0 mt-0.5"
                    />
                    <div className="space-y-2">
                      <p className="text-surface-bright text-xs sm:text-sm italic leading-relaxed">
                        “Pantry Pal transformed how we eat clean and prioritize fresh wholesome
                        groceries. We eliminated grocery waste completely within our first three
                        weeks.”
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-1 gap-1">
                        <span className="font-space-grotesk text-xs font-semibold text-volt">
                          Dr. Elena Ward, Functional Nutritionist
                        </span>
                        <div className="flex text-volt">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Icon
                              key={i}
                              name="star"
                              className="text-[15px]"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Login Card & Credentials */}
              <div className="lg:col-span-5 flex flex-col justify-center bg-surface-container-lowest rounded-2xl p-6 sm:p-10 shadow-sm border border-outline-variant/40 relative">
                <div className="max-w-md w-full mx-auto space-y-6">
                  {/* Section Title */}
                  <div className="space-y-1.5">
                    <h2 className="font-space-grotesk text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
                      {!isSignUp ? 'Welcome back' : 'Create your account'}
                    </h2>
                    <p className="text-sm text-outline">
                      {!isSignUp
                        ? 'Sign in to monitor your pantry stock and nutrient health.'
                        : 'Start tracking your kitchen inventory with zero commitments.'}
                    </p>
                  </div>

                  {/* Social Buttons Group */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-on-surface font-space-grotesk text-xs font-semibold shadow-sm border border-outline-variant/30 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                      type="button"
                      onClick={handleGoogleSignIn}
                      disabled={googleLoading || status === 'submitting'}
                    >
                      {googleLoading ? (
                        <Icon name="progress_activity" className="text-[18px] animate-spin text-primary" />
                      ) : (
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                          <path
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            fill="#4285F4"
                          />
                          <path
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            fill="#34A853"
                          />
                          <path
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                            fill="#FBBC05"
                          />
                          <path
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                            fill="#EA4335"
                          />
                        </svg>
                      )}
                      <span>{googleLoading ? 'Connecting...' : 'Google'}</span>
                    </button>
                    <button
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-on-surface font-space-grotesk text-xs font-semibold shadow-sm border border-outline-variant/30 active:scale-[0.98]"
                      type="button"
                      onClick={() => setAuthError('Apple sign-in is not configured yet. Please use Google or Email.')}
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.67-1.09 1.74-.95 2.77.99.08 2.03-.52 2.68-1.27z" />
                      </svg>
                      <span>Apple</span>
                    </button>
                  </div>

                  {authError && (
                    <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-body-sm flex items-start gap-2.5">
                      <Icon name="error" className="text-[20px] text-red-500 shrink-0 mt-0.5" />
                      <div className="flex-1 leading-snug">{authError}</div>
                    </div>
                  )}

                  {!isSupabaseConfigured && (
                    <div className="p-3 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
                      <Icon name="info" className="text-[18px] text-amber-600 shrink-0" />
                      <span>Supabase belum terhubung. Konfigurasikan file <code>.env</code> untuk mengaktifkan login Google secara live.</span>
                    </div>
                  )}

                  {/* Divider */}
                  <div className="relative flex items-center justify-center">
                    <div className="w-full h-px bg-surface-container-high" />
                    <span className="absolute px-3 bg-surface-container-lowest text-outline font-space-grotesk text-[11px] font-semibold uppercase tracking-wider">
                      {!isSignUp ? 'or sign in with email' : 'or sign up with email'}
                    </span>
                  </div>

                  {/* ===== SIGN IN FORM ===== */}
                  {!isSignUp && (
                    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                      {/* Email Field */}
                      <div className="space-y-1.5">
                        <label
                          className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                          htmlFor="email"
                        >
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline border ${
                              errors.email ? 'border-error ring-1 ring-error' : 'border-transparent'
                            }`}
                            id="email"
                            name="email"
                            placeholder="name@cleanpantry.io"
                            required
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              clearError('email');
                            }}
                          />
                          <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                            alternate_email
                          </span>
                        </div>
                        {errors.email && (
                          <p className="text-xs text-error mt-1">{errors.email}</p>
                        )}
                      </div>

                      {/* Password Field */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label
                            className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                            htmlFor="password"
                          >
                            Password
                          </label>
                          <a
                            className="font-space-grotesk text-xs text-primary underline hover:text-on-surface transition-colors"
                            href="#forgot"
                          >
                            Forgot password?
                          </a>
                        </div>
                        <div className="relative">
                          <input
                            className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline pr-11 border ${
                              errors.password
                                ? 'border-error ring-1 ring-error'
                                : 'border-transparent'
                            }`}
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            required
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              clearError('password');
                            }}
                          />
                          <button
                            aria-label="Toggle password visibility"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1 flex items-center justify-center transition-colors"
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            <Icon
                              name={showPassword ? 'visibility_off' : 'visibility'}
                              className="text-[18px]"
                            />
                          </button>
                        </div>
                        {errors.password && (
                          <p className="text-xs text-error mt-1">{errors.password}</p>
                        )}
                      </div>

                      {/* Remember Me & Security Status */}
                      <div className="flex items-center justify-between pt-1">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input
                            checked={remember}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer"
                            id="rememberMe"
                            type="checkbox"
                            onChange={(e) => setRemember(e.target.checked)}
                          />
                          <span className="text-xs sm:text-sm text-on-surface-variant">
                            Remember this device
                          </span>
                        </label>
                      </div>

                      {/* Primary Action Button */}
                      <button
                        className="w-full py-3.5 px-4 rounded-xl bg-volt text-volt-dark hover:bg-volt-dim transition-all duration-150 font-space-grotesk text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md active:translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed"
                        id="submitBtn"
                        type="submit"
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? (
                          <>
                            <span className="w-4 h-4 border-2 border-volt-dark border-t-transparent rounded-full animate-spin" />
                            <span>Validating Access...</span>
                          </>
                        ) : status === 'success' ? (
                          <>
                            <span>Connected</span>
                            <Icon name="check" className="text-lg font-bold" />
                          </>
                        ) : (
                          <>
                            <span>Sign In</span>
                          </>
                        )}
                      </button>

                      {/* Instant Guest Demo Button */}
                      <button
                        className="w-full py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors text-on-surface font-space-grotesk text-xs font-semibold flex items-center justify-center gap-2 border border-outline-variant/40 active:scale-[0.98]"
                        type="button"
                        onClick={handleGuestDemo}
                        disabled={status === 'submitting'}
                      >
                        <span>Try Instant Guest Demo</span>
                      </button>
                    </form>
                  )}

                  {/* ===== SIGN UP / TRIAL FORM ===== */}
                  {isSignUp && (
                    <form className="space-y-4" onSubmit={handleRegister} noValidate>
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label
                          className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                          htmlFor="fullName"
                        >
                          Full Name
                        </label>
                        <input
                          className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline border ${
                            registerErrors.fullName
                              ? 'border-error ring-1 ring-error'
                              : 'border-transparent'
                          }`}
                          id="fullName"
                          name="fullName"
                          placeholder="Alex Carter"
                          type="text"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            clearRegisterError('fullName');
                          }}
                        />
                        {registerErrors.fullName && (
                          <p className="text-xs text-error mt-1">{registerErrors.fullName}</p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div className="space-y-1.5">
                        <label
                          className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                          htmlFor="reg-email"
                        >
                          Email Address
                        </label>
                        <input
                          className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline border ${
                            registerErrors.email
                              ? 'border-error ring-1 ring-error'
                              : 'border-transparent'
                          }`}
                          id="reg-email"
                          name="email"
                          placeholder="name@cleanpantry.io"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearRegisterError('email');
                          }}
                        />
                        {registerErrors.email && (
                          <p className="text-xs text-error mt-1">{registerErrors.email}</p>
                        )}
                      </div>

                      {/* Password Field */}
                      <div className="space-y-1.5">
                        <label
                          className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                          htmlFor="reg-password"
                        >
                          Password
                        </label>
                        <div className="relative">
                          <input
                            className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline pr-11 border ${
                              registerErrors.password
                                ? 'border-error ring-1 ring-error'
                                : 'border-transparent'
                            }`}
                            id="reg-password"
                            name="password"
                            placeholder="At least 8 characters"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              clearRegisterError('password');
                            }}
                          />
                          <button
                            aria-label="Toggle password visibility"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface p-1 flex items-center justify-center transition-colors"
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                          >
                            <Icon
                              name={showPassword ? 'visibility_off' : 'visibility'}
                              className="text-[18px]"
                            />
                          </button>
                        </div>
                        {registerErrors.password && (
                          <p className="text-xs text-error mt-1">{registerErrors.password}</p>
                        )}
                      </div>

                      {/* Confirm Password Field */}
                      <div className="space-y-1.5">
                        <label
                          className="block font-space-grotesk text-xs uppercase tracking-wider text-on-surface font-semibold"
                          htmlFor="confirmPassword"
                        >
                          Confirm Password
                        </label>
                        <input
                          className={`w-full bg-surface-container-low text-on-surface px-4 py-3 rounded-xl text-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary transition-all placeholder:text-outline border ${
                            registerErrors.confirmPassword
                              ? 'border-error ring-1 ring-error'
                              : 'border-transparent'
                          }`}
                          id="confirmPassword"
                          name="confirmPassword"
                          placeholder="Re-enter your password"
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            clearRegisterError('confirmPassword');
                          }}
                        />
                        {registerErrors.confirmPassword && (
                          <p className="text-xs text-error mt-1">
                            {registerErrors.confirmPassword}
                          </p>
                        )}
                      </div>

                      {/* Trial perks list */}
                      <ul className="space-y-1.5 rounded-xl bg-surface-container-low border border-outline-variant/40 p-3 text-xs">
                        {[
                          'Barcode & receipt auto-scan',
                          'Smart 48-hour expiry notifications',
                          'Zero-waste recipe matching',
                        ].map((perk) => (
                          <li
                            key={perk}
                            className="flex items-center gap-2 text-on-surface-variant font-medium"
                          >
                            <Icon name="check_circle" className="text-[16px] text-primary" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Terms agreement */}
                      <div>
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            checked={agreeTerms}
                            className="mt-0.5 w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant"
                            type="checkbox"
                            onChange={(e) => {
                              setAgreeTerms(e.target.checked);
                              clearRegisterError('agreeTerms');
                            }}
                          />
                          <span className="text-xs text-on-surface-variant select-none">
                            I agree to the <a className="text-primary underline" href="#terms">Terms</a> and{' '}
                            <a className="text-primary underline" href="#privacy">Privacy Policy</a>. Start my free trial ending {trialEndLabel}.
                          </span>
                        </label>
                        {registerErrors.agreeTerms && (
                          <p className="mt-1 text-xs text-error">{registerErrors.agreeTerms}</p>
                        )}
                      </div>

                      {/* Primary CTA */}
                      <button
                        className="w-full py-3.5 px-4 rounded-xl bg-volt text-volt-dark hover:bg-volt-dim transition-all duration-150 font-space-grotesk text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md active:translate-y-0.5 disabled:opacity-75 disabled:cursor-not-allowed"
                        type="submit"
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? (
                          <>
                            <span className="w-4 h-4 border-2 border-volt-dark border-t-transparent rounded-full animate-spin" />
                            <span>Creating Trial Account...</span>
                          </>
                        ) : status === 'success' ? (
                          <>
                            <span>Account Activated</span>
                            <Icon name="check" className="text-lg font-bold" />
                          </>
                        ) : (
                          <>
                            <span>Start Free 14-Day Trial</span>
                            <Icon name="rocket_launch" className="text-lg font-bold" />
                          </>
                        )}
                      </button>
                    </form>
                  )}

                  {/* Feedback Toast */}
                  {status === 'success' && (
                    <div className="p-3 rounded-xl bg-surface-container text-on-surface text-xs flex items-center gap-2 border border-primary/20 animate-fade-in">
                      <Icon name="check_circle" className="text-primary text-base" />
                      <span>Authentication verified. Loading nutritional dashboard...</span>
                    </div>
                  )}

                  {/* Bottom Switch Link */}
                  <p className="pt-2 text-center text-xs sm:text-sm text-outline">
                    {!isSignUp ? (
                      <>
                        Don't have an account?
                        <button
                          type="button"
                          onClick={() => switchMode(true)}
                          className="text-on-surface font-space-grotesk font-semibold underline hover:text-primary transition-colors ml-1.5"
                        >
                          Start tracking free / Sign Up
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?
                        <button
                          type="button"
                          onClick={() => switchMode(false)}
                          className="text-on-surface font-space-grotesk font-semibold underline hover:text-primary transition-colors ml-1.5"
                        >
                          Sign in instead
                        </button>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Footer Metadata */}
            <footer className="text-center pt-8 mt-6 text-outline text-xs">
              <div>© 2026 Pantry Pal Technologies Inc. All rights reserved.</div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
