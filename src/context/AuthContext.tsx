import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "Admin" | "Faculty" | "Principal";
export type User = {
  name: string;
  email: string;
  role: UserRole;
};

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Mock login
  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((res) => setTimeout(res, 500));
    // Mock user data
    setCurrentUser({
      name: "Dr. Harshini",
      email,
      role:
        email === "admin@univ.edu"
          ? "Admin"
          : email === "principal@univ.edu"
          ? "Principal"
          : "Faculty",
    });
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
