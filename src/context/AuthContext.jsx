import { createContext, useContext, useState } from 'react';
import { loadState } from '../utils/storage';
import { seedData } from '../data/seed';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('mbeccul_user');
    return s ? JSON.parse(s) : null;
  });

  const login = (email, password) => {
    // Load from localStorage if it exists, otherwise fall back to seed
    const state = loadState() || seedData;
    const users = state.users || seedData.users;

    const found = users.find(
      u => u.email.trim().toLowerCase() === email.trim().toLowerCase()
        && u.password === password
    );

    if (found && found.status === 'active') {
      const { password: _, ...safeUser } = found;
      setUser(safeUser);
      localStorage.setItem('mbeccul_user', JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    return { success: false };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mbeccul_user');
  };

  const isAdmin   = user?.role === 'admin';
  const isManager = user?.role === 'manager';
  const isClient  = user?.role === 'client';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isAdmin, isManager, isClient }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}
