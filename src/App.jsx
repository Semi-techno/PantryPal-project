import { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import InventoryPage from './pages/InventoryPage.jsx';
import { supabase, isSupabaseConfigured } from './utils/supabaseClient.js';
import Icon from './components/Icon.jsx';

export default function App() {
  // 'landing' | 'auth' | 'app'
  const [screen, setScreen] = useState('landing');
  // Which auth view to open: 'login' | 'register'.
  const [authMode, setAuthMode] = useState('login');
  // Holds trial/account metadata when a user registers (null for plain sign-in).
  const [account, setAccount] = useState(null);
  // Supabase Auth User
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    // 1. Get initial session (detects Google OAuth callback token in URL automatically)
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        setScreen('app');
      }
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });

    // 2. Listen to auth state changes (sign in, sign out, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setUser(session.user);
        setScreen('app');
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setAccount(null);
        setScreen('landing');
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setScreen('auth');
  };

  const handleLogin = (accountData = null) => {
    if (accountData) {
      setAccount(accountData);
      if (!user) {
        setUser(accountData);
      }
    }
    setScreen('app');
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setAccount(null);
    setScreen('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-on-surface">
        <div className="flex items-center gap-3">
          <Icon name="progress_activity" className="text-3xl text-primary animate-spin" />
          <span className="text-title-md font-title-md text-primary">Memuat Pantry Pal...</span>
        </div>
      </div>
    );
  }

  if (screen === 'landing') {
    return (
      <LandingPage
        onSignIn={() => openAuth('login')}
        onGetStarted={() => openAuth('register')}
      />
    );
  }

  if (screen === 'auth') {
    return (
      <LoginPage
        initialMode={authMode}
        onLogin={handleLogin}
        onBack={() => setScreen('landing')}
      />
    );
  }

  return (
    <InventoryPage
      account={account}
      user={user}
      onLogout={handleLogout}
    />
  );
}
