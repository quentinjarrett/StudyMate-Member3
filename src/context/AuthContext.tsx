import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import type { Session as SupabaseSession } from "@supabase/supabase-js";
import { AppState } from "react-native";

import { supabase } from "../lib/supabase";

type AuthContextType = {
  session: SupabaseSession | null;
  loading: boolean;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ error: string | null }>;
  signUp: (
    email: string,
    password: string,
    fullName: string,
  ) => Promise<{
    error: string | null;
    needsEmailConfirmation: boolean;
  }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SupabaseSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      setLoading(false);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          console.warn("Could not restore session:", error.message);
        } else {
          setSession(data.session);
        }
      })
      .catch((error: unknown) => {
        console.warn("Session restoration failed:", error);
      })
      .finally(() => {
        setLoading(false);
      });

    const appStateSubscription = AppState.addEventListener(
      "change",
      (state) => {
        if (state === "active") {
          supabase.auth.startAutoRefresh();
        } else {
          supabase.auth.stopAutoRefresh();
        }
      },
    );

    return () => {
      subscription.unsubscribe();
      appStateSubscription.remove();
    };
  }, []);

  const signIn = async (
    email: string,
    password: string,
  ): Promise<{ error: string | null }> => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    return {
      error: error?.message ?? null,
    };
  };

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
  ): Promise<{
    error: string | null;
    needsEmailConfirmation: boolean;
  }> => {
    if (!email.trim() || !password.trim() || !fullName.trim()) {
      return {
        error: "All fields are required.",
        needsEmailConfirmation: false,
      };
    }

    if (password.length < 6) {
      return {
        error: "Password must be at least 6 characters.",
        needsEmailConfirmation: false,
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });

    if (error) {
      return {
        error: error.message,
        needsEmailConfirmation: false,
      };
    }

    return {
      error: null,
      needsEmailConfirmation: !data.session,
    };
  };

  const signOut = async (): Promise<void> => {
    const { error } = await supabase.auth.signOut({
      scope: "local",
    });

    if (error) {
      throw new Error(error.message);
    }

    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return ctx;
}
