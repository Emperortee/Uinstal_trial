// /hooks/useAuth.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";
import type { User } from "../service/auth_service";

// Define the shape of your auth context
type AuthContextType = {
  user: User | null;
  token: string | null;
  checkFacial: boolean;
  email: string;
  password: string;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setCheckFacial: (val: boolean) => void;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
};

// Default values (mostly null/empty)
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [checkFacial, setCheckFacial] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        checkFacial,
        email,
        password,
        setUser,
        setToken,
        setCheckFacial,
        setEmail,
        setPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
