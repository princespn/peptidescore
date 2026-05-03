"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { signOut } from 'next-auth/react';
import backendSync from '@/lib/backendSync';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check session on mount and when window gains focus
  useEffect(() => {
    checkSession();
    
    const handleFocus = () => checkSession();
    window.addEventListener('focus', handleFocus);
    
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const checkSession = async () => {
    try {
      // Check if user has a valid token
      if (backendSync.isAuthenticated()) {
        const userProfile = await backendSync.getProfile();
        if (userProfile) {
          setUser(userProfile);
          return userProfile;
        } else {
          // Token is invalid, clear it
          backendSync.removeToken();
          setUser(null);
        }
      }
      
      // No valid backend token, check for NextAuth session as fallback
      const response = await fetch('/api/auth/session');
      const session = await response.json();
      
      if (session?.user) {
        // Only sync if we don't have a backend token (first-time OAuth login)
        const backendUser = await backendSync.syncOAuthUser({
          ...session.user,
          provider: 'google' // Default provider
        });
        
        if (backendUser) {
          setUser(backendUser);
          return backendUser;
        } else {
          setUser(session.user);
          return session.user;
        }
      } else {
        // No valid session found, ensure user is null
        setUser(null);
        return null;
      }
    } catch (error) {
      console.error('Error checking session:', error);
      // Clear any potentially corrupted state
      backendSync.removeToken();
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await backendSync.login(credentials);
      if (response.success) {
        setUser(response.user);
        return response;
      }
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await backendSync.register(userData);
      if (response.success) {
        setUser(response.user);
        return response;
      }
      return response;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      // Logout from backend first
      await backendSync.logout();
      
      // Clear NextAuth session
      await signOut({ redirect: false });
      
      // Clear local user state
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      // Even if backend logout fails, clear local state and NextAuth session
      try {
        await signOut({ redirect: false });
      } catch (signOutError) {
        console.error('SignOut error:', signOutError);
      }
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    checkSession
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
