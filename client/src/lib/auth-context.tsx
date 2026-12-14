import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { login as apiLogin, register as apiRegister } from "../services";
import type { AuthResponse } from "../types/auth";
import {
  clearStoredAuth,
  getStoredAuth,
  onAuthChange,
  setStoredAuth,
  type StoredAuth,
} from "./auth-storage";

type Role = "provider" | "student";
type AuthUser = StoredAuth["user"];
type AuthState = StoredAuth | null;

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  role: string | null;
  isProvider: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    role?: Role
  ) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => getStoredAuth());

  useEffect(() => onAuthChange(() => setState(getStoredAuth())), []);

  const value = useMemo<AuthContextValue>(() => {
    const apply = (res: AuthResponse) => {
      const next: StoredAuth = {
        token: res.token,
        user: res.user,
        role: res.role,
      };
      setStoredAuth(next);
      setState(next);
    };

    return {
      token: state?.token ?? null,
      user: state?.user ?? null,
      role: state?.role ?? null,
      isProvider: state?.role === "provider",
      login: async (email, password) => {
        apply(await apiLogin({ email, password }));
      },
      signup: async (name, email, password, role = "provider") => {
        apply(await apiRegister({ name, email, password, role }));
      },
      logout: () => {
        clearStoredAuth();
        setState(null);
      },
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
