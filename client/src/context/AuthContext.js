import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';
import clientLogger from '../utils/clientLogger';

const AuthContext = createContext();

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
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
      clientLogger.success('✅ [AuthProvider] - User loaded from localStorage');
      // Only verify token if NOT just logged in
      if (!justLoggedIn) {
        clientLogger.info('🔍 [AuthProvider] - Verifying token with server...');
        api.get('/auth/me')
          .then((response) => {
            if (response.data.success) {
              setUser(response.data.user);
              localStorage.setItem('user', JSON.stringify(response.data.user));
              clientLogger.success('✅ [AuthProvider] - Token verified');
            } else {
              clientLogger.error('❌ [AuthProvider] - Token verification failed');
              logout();
            }
          })
          .catch((error) => {
            clientLogger.error(`❌ [AuthProvider] - Token verification error: ${error.message}`);
            logout();
          })
          .finally(() => {
            setLoading(false);
          });
      } else {
        // Skip verification, user just logged in
        clientLogger.success('✅ [AuthProvider] - User just logged in, skipping verification');
        setLoading(false);
        setJustLoggedIn(false); // Reset for next time
      }
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      clientLogger.info('🔐 [Client Login] - Login attempt started');
      clientLogger.debug(`Email: ${email}, Password: ${password}`);
      
      clientLogger.info('📡 [Client Login] - Sending login request to server...');
      const response = await api.post('/auth/login', { email, password });
      
      clientLogger.info('📨 [Client Login] - Response received');
      clientLogger.debug(`Response data: ${JSON.stringify(response.data)}`);
      
      if (response.data.success) {
        clientLogger.success('✅ [Client Login] - Login successful!');
        clientLogger.debug(`Token: ${response.data.token}`);
        clientLogger.debug(`User: ${JSON.stringify(response.data.user)}`);
        
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setUser(response.data.user);
        setJustLoggedIn(true);
        
        clientLogger.success('✅ [Client Login] - Token and user saved to localStorage');
        return { success: true };
      }
    } catch (error) {
      clientLogger.error('❌ [Client Login] - Error occurred');
      clientLogger.debug(`Error response: ${JSON.stringify(error.response)}`);
      clientLogger.debug(`Error status: ${error.response?.status}`);
      clientLogger.debug(`Error message: ${error.response?.data?.message}`);
      clientLogger.debug(`Full error: ${error.message}`);
      
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

