import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { STORAGE_KEYS, MOCK_AVATARS } from '../constants';
import { StorageService } from '../services/storageService';

interface AuthContextType {
  user: User | null;
  login: (username: string) => void;
  register: (username: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username: string) => {
    const users = StorageService.getUsers();
    const existingUser = users.find(u => u.username.toLowerCase() === username.toLowerCase());
    
    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(existingUser));
    } else {
      alert("User not found. Please register.");
    }
  };

  const register = (username: string) => {
    const users = StorageService.getUsers();
    if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
      alert("Username already taken.");
      return;
    }

    const newUser: User = {
      id: `u_${Date.now()}`,
      username,
      avatar: MOCK_AVATARS[Math.floor(Math.random() * MOCK_AVATARS.length)],
      joinedAt: new Date().toISOString()
    };

    StorageService.saveUser(newUser);
    setUser(newUser);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};