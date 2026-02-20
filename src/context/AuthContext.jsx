import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AUTH_KEY = 'serivia_auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        const data = JSON.parse(stored);
        if (data?.user) setUser(data.user);
      }
    } catch (_) {}
  }, []);

  const login = useCallback((emailOrUsername, _password) => {
    const name = emailOrUsername?.trim() || 'User';
    const userData = { name: name.includes('@') ? name.split('@')[0] : name };
    setUser(userData);
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user: userData }));
  }, []);

  const signUp = useCallback((name, _email, _password) => {
    const displayName = (name?.trim() || 'User').replace(/\s+/g, ' ').trim();
    const userData = { name: displayName || 'User' };
    setUser(userData);
    localStorage.setItem(AUTH_KEY, JSON.stringify({ user: userData }));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
