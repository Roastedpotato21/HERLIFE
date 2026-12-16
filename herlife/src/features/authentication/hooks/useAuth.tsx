import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/services/supabase/client';
import { guestStore } from '@/services/storage/guestStore';
import { authService } from '../services/supabaseAuth';

const GUEST_STORAGE_KEY = 'herlife_guest';

function getStoredGuestMode() {
  try {
    return localStorage.getItem(GUEST_STORAGE_KEY) === 'true';
  } catch (error) {
    console.warn('[HERLIFE] Could not read guest mode from local storage:', error);
    return false;
  }
}

function persistGuestMode(enabled: boolean) {
  try {
    if (enabled) {
      localStorage.setItem(GUEST_STORAGE_KEY, 'true');
    } else {
      localStorage.removeItem(GUEST_STORAGE_KEY);
    }
  } catch (error) {
    console.warn('[HERLIFE] Could not persist guest mode to local storage:', error);
  }
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  isGuest: boolean;
  isLoading: boolean;
  signOut: () => Promise<void>;
  setGuest: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    let authEventReceived = false;
    setIsGuest(getStoredGuestMode());

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      authEventReceived = true;
      setSession(s);
      setUser(s?.user ?? null);
      if (s) {
        persistGuestMode(false);
        setIsGuest(false);
      }
    });

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (error) throw error;
        if (isMounted && !authEventReceived) {
          setSession(data.session);
          setUser(data.session?.user ?? null);
          if (data.session) setIsGuest(false);
        }
      })
      .catch((error: unknown) => {
        console.error('[HERLIFE] Could not restore the Supabase session:', error);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    if (session) await authService.signOut();
    persistGuestMode(false);
    setSession(null);
    setUser(null);
    setIsGuest(false);
  };

  const setGuest = () => {
    persistGuestMode(true);
    setIsGuest(true);
  };

  return (
    <AuthContext.Provider value={{ user, session, isGuest, isLoading, signOut, setGuest }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// Re-export guestStore for convenience
export { guestStore };
