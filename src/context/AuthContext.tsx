import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (name: string, email: string, password: string, phone?: string, address?: string) => { success: boolean; message: string };
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const defaultUsers: (User & { password: string })[] = [
  {
    id: 'petugas-1',
    name: 'Petugas Perpustakaan',
    email: 'petugas@lunar.com',
    password: 'petugas123',
    role: 'petugas',
    phone: '081234567890',
    createdAt: '2024-01-01',
  },
  {
    id: 'kepala-1',
    name: 'Kepala Perpustakaan',
    email: 'kepala@lunar.com',
    password: 'kepala123',
    role: 'kepala',
    phone: '081234567891',
    createdAt: '2024-01-01',
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<(User & { password: string })[]>(() => {
    const stored = localStorage.getItem('lunar_users');
    return stored ? JSON.parse(stored) : defaultUsers;
  });

  useEffect(() => {
    const stored = localStorage.getItem('lunar_current_user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('lunar_users', JSON.stringify(allUsers));
  }, [allUsers]);

  const login = (email: string, password: string) => {
    const found = allUsers.find((u) => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem('lunar_current_user', JSON.stringify(userData));
      return { success: true, message: 'Login berhasil!' };
    }
    return { success: false, message: 'Email atau password salah!' };
  };

  const register = (name: string, email: string, password: string, phone?: string, address?: string) => {
    if (allUsers.find((u) => u.email === email)) {
      return { success: false, message: 'Email sudah terdaftar!' };
    }
    const newUser: User & { password: string } = {
      id: `anggota-${Date.now()}`,
      name,
      email,
      password,
      role: 'anggota',
      phone,
      address,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAllUsers((prev) => [...prev, newUser]);
    const { password: _, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem('lunar_current_user', JSON.stringify(userData));
    return { success: true, message: 'Registrasi berhasil!' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('lunar_current_user');
  };

  const users = allUsers.map(({ password: _, ...u }) => u);

  return (
    <AuthContext.Provider value={{ user, users, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
