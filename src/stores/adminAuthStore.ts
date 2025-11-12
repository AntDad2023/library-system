import { create } from 'zustand';
import { AdminUser } from '../types';

interface AdminAuthState {
  admin: AdminUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  
  // 方法
  setAdmin: (admin: AdminUser | null, token: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export const useAdminAuthStore = create<AdminAuthState>((set) => ({
  // 初始状态
  admin: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  
  // 设置管理员信息
  setAdmin: (admin, token) => set({ 
    admin, 
    token, 
    isAuthenticated: !!admin && !!token,
    error: null 
  }),
  
  // 设置加载状态
  setLoading: (loading) => set({ loading }),
  
  // 设置错误信息
  setError: (error) => set({ error }),
  
  // 退出登录
  logout: () => set({ 
    admin: null, 
    token: null, 
    isAuthenticated: false,
    error: null 
  })
}));