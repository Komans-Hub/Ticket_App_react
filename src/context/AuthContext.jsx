import React, { createContext, useState, useEffect, useCallback } from 'react';
import { getSession, setSession, clearSession } from '../utils/storage';

export const AuthContext = createContext();

const DEMO_CREDENTIALS = {
  email: 'demo@ticketapp.com',
  password: '12345',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session.user);
    }
    setLoading(false);
  }, []);

  /**
   * Login function - simulates API call
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise} Resolves on success, rejects on failure
   */
  const login = useCallback(async (email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API delay
      setTimeout(() => {
        if (
          email === DEMO_CREDENTIALS.email &&
          password === DEMO_CREDENTIALS.password
        ) {
          const userData = {
            id: 'user_demo',
            name: 'Demo User',
            email: email,
          };

          const sessionData = {
            user: userData,
            token: `token_${Date.now()}`,
            expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
          };

          setSession(sessionData);
          setUser(userData);
          resolve(userData);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 500);
    });
  }, []);

  /**
   * Signup function - simulates user registration
   * @param {Object} userData - User registration data
   * @returns {Promise} Resolves on success, rejects on failure
   */
  const signup = useCallback(async (userData) => {
    return new Promise((resolve, reject) => {
      // Simulate API delay
      setTimeout(() => {
        // In a real app, this would call an API
        // For demo purposes, we'll just auto-login the user
        const newUser = {
          id: `user_${Date.now()}`,
          name: userData.name,
          email: userData.email,
        };

        const sessionData = {
          user: newUser,
          token: `token_${Date.now()}`,
          expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        };

        setSession(sessionData);
        setUser(newUser);
        resolve(newUser);
      }, 500);
    });
  }, []);

  /**
   * Logout function - clears session and user state
   */
  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  /**
   * Check if session is still valid
   * @returns {boolean}
   */
  const checkSession = useCallback(() => {
    const session = getSession();
    if (!session) return false;

    // Check if session has expired
    if (session.expiresAt && Date.now() > session.expiresAt) {
      logout();
      return false;
    }

    return true;
  }, [logout]);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    checkSession,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};