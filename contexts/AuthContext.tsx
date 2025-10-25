import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'student' | 'faculty' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('klh_hub_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error('Failed to parse stored user:', err);
        localStorage.removeItem('klh_hub_user');
      }
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('klh_hub_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('klh_hub_user');
    }
  }, [user]);

  const login = async (email: string, password: string, role: UserRole) => {
    // Call the API (which will fallback to mock if backend not configured)
    const { login: apiLogin } = await import('../services/api');
    const response = await apiLogin(email, password);
    
    if (response.success) {
      // Use user data from backend if available, otherwise create locally
      let newUser: User;
      if (response.user) {
        newUser = {
          id: response.user.id,
          email: response.user.email,
          name: response.user.name,
          role: response.user.role as UserRole,
        };
      } else {
        // Fallback for mock mode
        newUser = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          role,
        };
      }
      setUser(newUser);
      
      // Store token if provided
      if (response.token) {
        localStorage.setItem('klh_hub_token', response.token);
      }
    } else {
      throw new Error(response.message || 'Login failed');
    }
  };

  const signup = async (email: string, password: string, name: string, role: UserRole) => {
    // Call the API (which will fallback to mock if backend not configured)
    const { signup: apiSignup } = await import('../services/api');
    const response = await apiSignup(email, password, name, role);
    
    if (response.success) {
      // Use user data from backend if available, otherwise create locally
      let newUser: User;
      if (response.user) {
        newUser = {
          id: response.user.id,
          email: response.user.email,
          name: response.user.name,
          role: response.user.role as UserRole,
        };
      } else {
        // Fallback for mock mode
        newUser = {
          id: Math.random().toString(36).substr(2, 9),
          email,
          name,
          role,
        };
      }
      setUser(newUser);
      
      // Store token if provided
      if (response.token) {
        localStorage.setItem('klh_hub_token', response.token);
      }
    } else {
      throw new Error(response.message || 'Signup failed');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('klh_hub_token');
    localStorage.removeItem('klh_hub_user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
