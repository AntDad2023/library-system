import { AdminUser, LoginRequest, LoginResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// API工具函数
async function fetchApi<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || '请求失败');
    }

    return data;
  } catch (error) {
    console.error('API请求失败:', error);
    throw error;
  }
}

// 管理员相关API
export const adminApi = {
  // 管理员登录
  login: (credentials: LoginRequest) => {
    return fetchApi<LoginResponse>('/admin/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  // 获取管理员信息
  getProfile: (token: string) => {
    return fetchApi<{ success: boolean; data: AdminUser; message?: string }>('/admin/profile', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  },

  // 获取用户登录记录
  getUserLoginRecords: (token: string, phone?: string, limit?: number) => {
    const params = new URLSearchParams();
    if (phone) params.append('phone', phone);
    if (limit) params.append('limit', limit.toString());

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/admin/user-login-records?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取管理员操作日志
  getActionLogs: (token: string, limit?: number) => {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/admin/action-logs?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取系统统计数据
  getStatistics: (token: string) => {
    return fetchApi<{ success: boolean; data: any; message?: string }>('/admin/statistics', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  },
};