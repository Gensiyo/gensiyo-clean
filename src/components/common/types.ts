// src/components/common/types.ts
export interface User {
  id: string;
  name?: string;
  email?: string;
  avatar?: string;
  role?: 'user' | 'admin' | 'pro' | 'enterprise';
  plan?: 'free' | 'pro' | 'enterprise';
  createdAt: string;
  lastLoginAt?: string;
}

export interface HeaderConfig {
  variant?: 'default' | 'minimal' | 'landing';
  showAuth?: boolean;
  showThemeToggle?: boolean;
  showNotifications?: boolean;
}

