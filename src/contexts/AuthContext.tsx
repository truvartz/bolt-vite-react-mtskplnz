import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('dairy_farm_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo login - in production this would call an API
    const demoUsers: { [key: string]: User } = {
      'admin@farm.com': {
        id: '1',
        name: 'Admin User',
        email: 'admin@farm.com',
        role: 'admin',
        permissions: ['all']
      },
      'vet@farm.com': {
        id: '2',
        name: 'Dr. Veterinarian',
        email: 'vet@farm.com',
        role: 'veterinarian',
        permissions: ['view_animals', 'manage_health', 'manage_reproduction', 'view_reports']
      },
      'milker@farm.com': {
        id: '3',
        name: 'Milker User',
        email: 'milker@farm.com',
        role: 'milker',
        permissions: ['view_animals', 'manage_milk', 'view_feeding']
      },
      'caretaker@farm.com': {
        id: '4',
        name: 'Caretaker User',
        email: 'caretaker@farm.com',
        role: 'caretaker',
        permissions: ['view_animals', 'manage_feeding', 'view_health']
      }
    };

    const foundUser = demoUsers[email];
    if (foundUser && password === 'demo123') {
      setUser(foundUser);
      localStorage.setItem('dairy_farm_user', JSON.stringify(foundUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dairy_farm_user');
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return user.permissions.includes('all') || user.permissions.includes(permission);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission }}>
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
