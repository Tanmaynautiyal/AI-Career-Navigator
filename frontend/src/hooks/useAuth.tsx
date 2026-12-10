import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { STORAGE_KEYS } from "@/config/constants";
import { authService, type UserProfile } from "@/services/authService";

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string) => Promise<void>;
  updateProfile: (fullName: string, currentRole: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(() =>
    Boolean(localStorage.getItem(STORAGE_KEYS.authToken)),
  );

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.authToken);
    if (!token) {
      setLoading(false);
      return;
    }
    authService
      .getMe()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem(STORAGE_KEYS.authToken);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authService.login({ email, password });
    localStorage.setItem(STORAGE_KEYS.authToken, res.access_token);
    setUser(res.user);
  };

  const register = async (fullName: string, email: string, password: string) => {
    const res = await authService.register({ full_name: fullName, email, password });
    localStorage.setItem(STORAGE_KEYS.authToken, res.access_token);
    setUser(res.user);
  };

  const updateProfile = async (fullName: string, currentRole: string) => {
    const updated = await authService.updateMe({
      full_name: fullName,
      current_role: currentRole,
    });
    setUser(updated);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.authToken);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, updateProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
