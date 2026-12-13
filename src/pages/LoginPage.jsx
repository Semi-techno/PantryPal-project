import { useState } from 'react';
import { Eye, EyeOff, ArrowLeft, Loader2, CheckCircle2, Leaf } from 'lucide-react';
import { BrandLogo, Button, MagicBento } from '../components/ui/index.js';
import { supabase, isSupabaseConfigured } from '../utils/supabaseClient.js';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function LoginPage({ onLogin, onBack, initialMode = 'login' }) {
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
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email.trim())) next.email = 'Enter a valid email address.';

    if (!password) next.password = 'Password is required.';
    else if (password.length < 8) next.password = 'Password must be at least 8 characters.';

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
        setAuthError(err.message || 'Sign in failed. Please check your email and password.');
      }
    } else {
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => onLogin?.({ email: email.trim(), name: email.split('@')[0] }), 600);
      }, 700);
    }
  };

  const handleGuestDemo = () => {
    setEmail('guest@pantrypal.app');
    setPassword('OptimalNutrition2026');
    setAuthError('');
    setErrors({ email: '', password: '' });
    onLogin?.({ email: 'guest@pantrypal.app', name: 'Guest Explorer' });
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    if (!isSupabaseConfigured || !supabase) {
      setAuthError(
        'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
      );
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
      setAuthError(err.message || 'Could not connect to Google sign-in.');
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
    if (!fullName.trim()) next.fullName = 'Your full name is required.';
    if (!email.trim()) next.email = 'Email address is required.';
    else if (!isValidEmail(email.trim())) next.email = 'Enter a valid email address.';
    if (!password) next.password = 'Password is required.';
    else if (password.length < 8) next.password = 'Password must be at least 8 characters.';
    if (!confirmPassword) next.confirmPassword = 'Please confirm your password.';
    else if (confirmPassword !== password) next.confirmPassword = 'Passwords do not match.';
    if (!agreeTerms) next.agreeTerms = 'Please accept the terms to continue.';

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
        setAuthError(err.message || 'Could not create your account.');
      }
    } else {
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => onLogin?.(trialPayload), 600);
      }, 700);
    }
  };

  const inputBase =
    'w-full rounded-xl bg-light-surface border border-light-outline px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-lime focus:border-light-primary transition-colors';

  return (
    <div className="min-h-[100dvh] w-full grid grid-cols-1 lg:grid-cols-12 bg-light-surface">
      {/* Left Editorial Brand Panel (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-6 bg-light-surface-variant border-r border-light-outline p-gutter-xl flex-col justify-between gap-gutter-xl">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
            aria-label="Back to PantryPal home"
          >
            <BrandLogo className="h-7 w-auto text-light-on-surface" />
          </button>
        </div>

        <MagicBento
          theme="light"
          glowColor="#6CC000"
          columns={2}
          rowHeight={180}
          gap={14}
          radius={20}
          enableBorderGlow
          enableSpotlight
          enableTilt
          clickEffect
          items={[
            {
              id: 'kitchen-hero',
              colSpan: 2,
              rowSpan: 2,
              image: HERO_IMAGE,
              icon: <Leaf className="w-4 h-4" aria-hidden="true" />,
              label: 'PantryPal',
              title: 'Freshness at a glance',
              description: 'Snap groceries and track expiry dates before ingredients spoil.',
            },
            {
              id: 'health-score',
              colSpan: 1,
              surface: '#D9FEB4',
              content: (
                <div className="flex flex-col justify-between h-full">
                  <span className="font-label text-label-sm uppercase text-on-fresh">
                    Pantry Health
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-display text-display-lg-mobile text-on-fresh tabular-nums">
                      94%
                    </span>
                    <span className="font-body text-body-sm text-on-fresh/80">
                      Stocked &amp; optimal
                    </span>
                  </div>
                </div>
              ),
            },
            {
              id: 'weekly-savings',
              colSpan: 1,
              title: 'Weekly savings',
              description: 'Less waste each week',
              visual: 'dashboard',
            },
          ]}
        />

        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Make something good with what you have.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Track ingredient freshness and discover weeknight recipes built around your pantry.
          </p>
        </div>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="lg:col-span-6 flex items-center justify-center p-page-margin sm:p-gutter-xl bg-light-surface">
        <div className="w-full max-w-md flex flex-col gap-gutter-lg">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-light-on-surface-variant hover:text-light-on-surface font-title text-body-md"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>
            <BrandLogo className="h-6 w-auto text-light-on-surface" />
            <div className="w-12" aria-hidden="true" />
          </div>

          <header className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {isSignUp ? 'Create account' : 'Sign in'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {isSignUp
                ? 'Start tracking your pantry and cutting food waste today.'
                : 'Welcome back to your PantryPal kitchen.'}
            </p>
          </header>

          {/* Mode Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-xl bg-light-surface-variant border border-light-outline">
            <button
              type="button"
              onClick={() => switchMode(false)}
              className={`py-2 rounded-lg font-title text-body-md transition-colors ${
                !isSignUp
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => switchMode(true)}
              className={`py-2 rounded-lg font-title text-body-md transition-colors ${
                isSignUp
                  ? 'bg-light-surface text-light-on-surface shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              Register
            </button>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl bg-expiring-bg border border-expiring/30 px-4 py-3 font-body text-body-sm text-on-expiring"
            >
              {authError}
            </div>
          )}

          {status === 'success' && (
            <div className="rounded-xl bg-fresh-bg border border-fresh/50 px-4 py-3 flex items-center gap-2 font-body text-body-sm text-on-fresh">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isSignUp ? 'Account created! Opening your kitchen…' : 'Signed in! Opening your kitchen…'}</span>
            </div>
          )}

          {!isSignUp ? (
            <form className="flex flex-col gap-gutter-md" onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-email" className="font-label text-label-md text-light-on-surface">
                  Email address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputBase}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError('email');
                  }}
                />
                {errors.email && (
                  <p className="font-body text-body-sm text-danger">{errors.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="login-password" className="font-label text-label-md text-light-on-surface">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="At least 8 characters"
                    className={`${inputBase} pr-11`}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError('password');
                    }}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="font-body text-body-sm text-danger">{errors.password}</p>
                )}
              </div>

              <label className="inline-flex items-center gap-2 text-body-sm text-light-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-light-outline text-light-primary focus:ring-lime"
                />
                <span>Remember me on this device</span>
              </label>

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
            </form>
          ) : (
            <form className="flex flex-col gap-gutter-md" onSubmit={handleRegister} noValidate>
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-name" className="font-label text-label-md text-light-on-surface">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Maya Lin"
                  className={inputBase}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearRegisterError('fullName');
                  }}
                />
                {registerErrors.fullName && (
                  <p className="font-body text-body-sm text-danger">{registerErrors.fullName}</p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-email" className="font-label text-label-md text-light-on-surface">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputBase}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearRegisterError('email');
                  }}
                />
                {registerErrors.email && (
                  <p className="font-body text-body-sm text-danger">{registerErrors.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-password" className="font-label text-label-md text-light-on-surface">
                  Password
                </label>
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  className={inputBase}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearRegisterError('password');
                  }}
                />
                {registerErrors.password && (
                  <p className="font-body text-body-sm text-danger">{registerErrors.password}</p>
                )}
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="reg-confirm" className="font-label text-label-md text-light-on-surface">
                  Confirm password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  className={inputBase}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearRegisterError('confirmPassword');
                  }}
                />
                {registerErrors.confirmPassword && (
                  <p className="font-body text-body-sm text-danger">{registerErrors.confirmPassword}</p>
                )}
              </div>

              <label className="inline-flex items-start gap-2 text-body-sm text-light-on-surface-variant cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => {
                    setAgreeTerms(e.target.checked);
                    clearRegisterError('agreeTerms');
                  }}
                  className="mt-0.5 rounded border-light-outline text-light-primary focus:ring-lime"
                />
                <span>I agree to the terms of service and start my 14-day free trial.</span>
              </label>
              {registerErrors.agreeTerms && (
                <p className="font-body text-body-sm text-danger">{registerErrors.agreeTerms}</p>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full" disabled={status === 'submitting'}>
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Creating account…</span>
                  </>
                ) : (
                  'Create account'
                )}
              </Button>
            </form>
          )}

          {/* Divider */}
          <div className="flex items-center gap-gutter-sm">
            <div className="h-px flex-1 bg-light-outline" />
            <span className="font-label text-label-sm text-light-on-surface-variant">or</span>
            <div className="h-px flex-1 bg-light-outline" />
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <Button
              variant="secondary"
              size="lg"
              className="w-full"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
            >
              {googleLoading ? 'Connecting to Google…' : 'Continue with Google'}
            </Button>
            <Button variant="ghost" size="md" className="w-full" onClick={handleGuestDemo}>
              Try guest demo
            </Button>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="hidden lg:inline-flex items-center justify-center gap-1.5 text-light-on-surface-variant hover:text-light-on-surface font-body text-body-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to homepage</span>
          </button>
        </div>
      </main>
    </div>
  );
}
