import { useState, useCallback } from 'react';
import { toast } from 'sonner';
import { borrowApi } from '../services/api';
import { BorrowRecord } from '../types';

export const useBorrow = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const borrowBook = useCallback(async (bookId: number, userPhone: string) => {
    try {
      setLoading(true);
      setError(null);

      // 验证手机号格式
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(userPhone)) {
        throw new Error('请输入正确的手机号格式');
      }

      const response = await borrowApi.borrowBook(bookId, userPhone);
      
      if (response.success) {
        toast.success('借阅成功！');
        return response.data;
      } else {
        throw new Error(response.message || '借阅失败');
      }
    } catch (error: any) {
      console.error('借阅失败:', error);
      const errorMessage = error.message || '借阅失败，请稍后重试';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const returnBook = useCallback(async (bookId: number, userPhone: string) => {
    try {
      setLoading(true);
      setError(null);

      // 验证手机号格式
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(userPhone)) {
        throw new Error('请输入正确的手机号格式');
      }

      const response = await borrowApi.returnBook(bookId, userPhone);
      
      if (response.success) {
        toast.success('归还成功！');
        return response.data;
      } else {
        throw new Error(response.message || '归还失败');
      }
    } catch (error: any) {
      console.error('归还失败:', error);
      const errorMessage = error.message || '归还失败，请稍后重试';
      setError(errorMessage);
      toast.error(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const getUserBorrowRecords = useCallback(async (phone: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await borrowApi.getUserBorrowRecords(phone);
      
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message || '获取借阅记录失败');
      }
    } catch (error: any) {
      console.error('获取借阅记录失败:', error);
      const errorMessage = error.message || '获取借阅记录失败，请稍后重试';
      setError(errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    borrowBook,
    returnBook,
    getUserBorrowRecords,
    loading,
    error
  };
};