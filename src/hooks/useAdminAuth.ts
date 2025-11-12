import { useState } from 'react';
import { toast } from 'sonner';
import { adminApi } from '../services/adminApi';
import { useAdminAuthStore } from '../stores/adminAuthStore';
import { LoginRequest } from '../types';

export const useAdminAuth = () => {
  const { admin, token, isAuthenticated, loading, error, setAdmin, setLoading, setError, logout } = useAdminAuthStore();

  const login = async (credentials: LoginRequest) => {
    try {
      setLoading(true);
      setError(null);

      // 验证输入
      if (!credentials.username || !credentials.password) {
        throw new Error('用户名和密码不能为空');
      }

      const response = await adminApi.login(credentials);
      
      if (response.success && response.token && response.user) {
        setAdmin(response.user, response.token);
        toast.success('管理员登录成功！');
        return response.user;
      } else {
        throw new Error(response.message || '登录失败');
      }
    } catch (error: any) {
      console.error('管理员登录失败:', error);
      const errorMessage = error.message || '登录失败，请检查用户名和密码';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    if (!token) return false;

    try {
      const response = await adminApi.getProfile(token);
      if (response.success && response.data) {
        setAdmin(response.data, token);
        return true;
      } else {
        logout();
        return false;
      }
    } catch (error) {
      console.error('认证检查失败:', error);
      logout();
      return false;
    }
  };

  const adminLogout = () => {
    logout();
    toast.success('已退出管理员登录');
  };

  return {
    // 状态
    admin,
    token,
    isAuthenticated,
    loading,
    error,
    
    // 方法
    login,
    checkAuth,
    logout: adminLogout
  };
};