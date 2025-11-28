import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState } from '../types';
import { storageService } from '../services/storage';

interface AuthContextType extends AuthState {
  login: (u: User) => void;
  logout: () => void;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    status: 'idle',
  });

  const refreshSession = async () => {
    try {
      const user = await storageService.getSession();
      setState({ user, status: user ? 'authenticated' : 'unauthenticated' });
    } catch (e) {
      setState({ user: null, status: 'unauthenticated' });
    }
  };

  useEffect(() => {
    refreshSession();
  }, []);

  const login = (user: User) => {
    setState({ user, status: 'authenticated' });
  };

  const logout = () => {
    storageService.logout();
    setState({ user: null, status: 'unauthenticated' });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};