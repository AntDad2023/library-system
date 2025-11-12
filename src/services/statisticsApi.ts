import { AdminUser, UserLoginRecord, AdminActionLog, StatisticsData, DateRangeQuery } from '../types';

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

// 统计分析相关API
export const statisticsApi = {
  // 获取热门图书
  getPopularBooks: (token: string, limit: number = 10, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/stats/popular-books?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取用户阅读偏好
  getUserPreferences: (token: string, limit: number = 10) => {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/stats/user-preferences?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取每日统计
  getDailyStats: (token: string, days: number = 30) => {
    const params = new URLSearchParams();
    if (days) params.append('days', days.toString());

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/stats/daily?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取用户阅读统计
  getUserReadingStats: (token: string, limit: number = 20) => {
    const params = new URLSearchParams();
    if (limit) params.append('limit', limit.toString());

    return fetchApi<{ success: boolean; data: any[]; message?: string }>(
      `/stats/user-reading?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },

  // 获取时间段统计
  getTimeRangeStats: (token: string, startDate: string, endDate: string) => {
    const params = new URLSearchParams();
    params.append('startDate', startDate);
    params.append('endDate', endDate);

    return fetchApi<{ success: boolean; data: any; message?: string }>(
      `/stats/time-range?${params.toString()}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
  },
};