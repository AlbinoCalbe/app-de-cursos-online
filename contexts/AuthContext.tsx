import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  subscription: 'free' | 'pro' | 'pro-plus';
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateSubscription: (plan: 'free' | 'pro' | 'pro-plus') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<'free' | 'pro' | 'pro-plus'>('free');

  const login = async (email: string, password: string) => {
    // Simulate login
    setUser({
      id: '1',
      name: 'Ana Silva',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612c9dc?w=80&h=80&fit=crop&crop=face'
    });
  };

  const logout = () => {
    setUser(null);
    setSubscription('free');
  };

  const updateSubscription = (plan: 'free' | 'pro' | 'pro-plus') => {
    setSubscription(plan);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoggedIn: !!user,
      subscription,
      login,
      logout,
      updateSubscription
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}