// context/AuthContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

type User = {
  id?: string;       // ✅ make optional
  email: string;
  newUser?: boolean; // ✅ added to align with auth_service
};

type AuthState = {
  authenticated: boolean;
  token: string | null;
  user: User | null;
};

type AuthContextType = {
  authState: AuthState;
  setAuthState: (state: AuthState) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    authenticated: false,
    token: null,
    user: null,
  });

  return (
    <AuthContext.Provider value={{ authState, setAuthState }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
