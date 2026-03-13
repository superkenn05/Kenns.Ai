import { useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kenn_ai_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('kenn_ai_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kenn_ai_user');
    localStorage.removeItem('kenn_ai_current_session_id');
    // We keep sessions for now, or we could clear them
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('kenn_ai_user', JSON.stringify(updatedUser));
    }
  };

  return {
    user,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user
  };
}
