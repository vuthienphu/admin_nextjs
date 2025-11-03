'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { decodeJWT, getUserFromToken, isTokenExpired } from '@/utils/jwt';

interface User {
  id: string;
  email?: string;
  name?: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (token: string, userData?: User) => void;
  logout: () => void;
  isLoading: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const isAdmin = user?.role === 'admin';

  // 🎯 HÀM LOGOUT
  const logout = useCallback(() => {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('user');
    setUser(null);
    router.push('/');
  }, [router]);

  // 🎯 HÀM LOGIN
  const login = useCallback((token: string, userData?: User) => {
    const decodedUser = getUserFromToken(token);
    if (!decodedUser) {
      alert('Token không hợp lệ');
      return;
    }

    if (decodedUser.role !== 'admin') {
      alert('Chỉ admin mới được truy cập hệ thống này');
      return;
    }

    sessionStorage.setItem('access_token', token);
    const finalUserData = userData || decodedUser;
    sessionStorage.setItem('user', JSON.stringify(finalUserData));
    setUser(finalUserData);
    router.push('/dashboard');
  }, [router]);

  // 🎯 CHECK AUTH KHI COMPONENT MOUNT
  useEffect(() => {
    const checkAuth = () => {
      const token = sessionStorage.getItem('access_token');
      if (!token) {
        if (pathname !== '/') router.push('/');
        setIsLoading(false);
        return;
      }

      if (isTokenExpired(token)) {
        logout();
        setIsLoading(false);
        return;
      }

      const userFromToken = getUserFromToken(token);
      if (!userFromToken || userFromToken.role !== 'admin') {
        logout();
        setIsLoading(false);
        return;
      }

      setUser(userFromToken);
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, logout]);

  // 🎯 REFRESH TOKEN TỰ ĐỘNG MỖI 1 PHÚT
  useEffect(() => {
    let isCancelled = false;

    const interval = setInterval(async () => {
      if (isCancelled) return;

      const token = sessionStorage.getItem('access_token');
      if (!token) return; // token rỗng → bỏ qua

      const decoded = decodeJWT(token);
      if (!decoded || !decoded.exp) {
        logout(); // token không hợp lệ → logout
        return;
      }

      const now = Date.now() / 1000;
      if (decoded.exp - now < 60) {
        try {
          const response = await fetch('http://127.0.0.1:8000/api/refreshToken', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Accept': 'application/json',
            },
          });

          if (response.ok) {
            const data = await response.json();
            if (!isCancelled && data.access_token) {
              sessionStorage.setItem('access_token', data.access_token);
              console.log('Token refreshed automatically');
            }
          } else {
            logout(); // refresh thất bại → logout
          }
        } catch (err) {
          console.error('Error refreshing token', err);
          logout();
        }
      }
    }, 60 * 1000);

    return () => {
      isCancelled = true;
      clearInterval(interval);
    };
  }, [logout]);

  const contextValue: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
