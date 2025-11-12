import { supabase } from './supabase';
import { Book, Category, BorrowRecord } from '../../src/types';

export class StatisticsService {
  // 获取热门图书统计
  static async getPopularBooks(limit = 10, startDate?: string, endDate?: string) {
    try {
      let query = supabase
        .from('borrow_records')
        .select(`
          book_id,
          book:books(
            *,
            category:categories(*)
          )
        `);

      if (startDate && endDate) {
        query = query
          .gte('borrow_date', startDate)
          .lte('borrow_date', endDate);
      }

      const { data, error } = await query;

      if (error) throw error;

      // 统计每本书的借阅次数
      const bookStats: { [key: number]: { book: Book; count: number } } = {};
      
      data?.forEach(record => {
        const bookId = record.book_id;
        if (bookStats[bookId]) {
          bookStats[bookId].count++;
        } else {
          bookStats[bookId] = {
            book: record.book as unknown as Book,
            count: 1
          };
        }
      });

      // 转换为数组并排序
      return Object.values(bookStats)
        .sort((a, b) => b.count - a.count)
        .slice(0, limit);
    } catch (error) {
      console.error('Get popular books error:', error);
      throw error;
    }
  }

  // 获取用户阅读偏好
  static async getUserPreferences(limit = 10) {
    try {
      const { data, error } = await supabase
        .from('borrow_records')
        .select(`
          book:books(
            category_id,
            category:categories(name)
          )
        `);

      if (error) throw error;

      // 按分类统计
      const categoryStats: { [key: number]: { category: string; count: number } } = {};
      
      data?.forEach(record => {
        const bookData = record.book as any;
        const categoryId = bookData?.category_id;
        const categoryName = bookData?.category?.[0]?.name || '未分类';
        
        if (categoryStats[categoryId]) {
          categoryStats[categoryId].count++;
        } else {
          categoryStats[categoryId] = {
            category: categoryName,
            count: 1
          };
        }
      });

      return Object.values(categoryStats)
        .sort((a, b) => b.count - a.count)
        .slice(0, limit);
    } catch (error) {
      console.error('Get user preferences error:', error);
      throw error;
    }
  }

  // 获取每日借阅统计
  static async getDailyStats(days = 30) {
    try {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const { data: borrowData, error: borrowError } = await supabase
        .from('borrow_records')
        .select('borrow_date')
        .gte('borrow_date', startDate.toISOString());

      const { data: returnData, error: returnError } = await supabase
        .from('borrow_records')
        .select('return_date')
        .gte('return_date', startDate.toISOString())
        .not('return_date', 'is', null);

      if (borrowError) throw borrowError;
      if (returnError) throw returnError;

      // 按日期统计
      const dailyStats: { [key: string]: { date: string; borrowCount: number; returnCount: number } } = {};
      
      // 初始化日期数组
      for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        dailyStats[dateStr] = {
          date: dateStr,
          borrowCount: 0,
          returnCount: 0
        };
      }

      // 统计借阅
      borrowData?.forEach(record => {
        const dateStr = record.borrow_date.split('T')[0];
        if (dailyStats[dateStr]) {
          dailyStats[dateStr].borrowCount++;
        }
      });

      // 统计归还
      returnData?.forEach(record => {
        const dateStr = record.return_date.split('T')[0];
        if (dailyStats[dateStr]) {
          dailyStats[dateStr].returnCount++;
        }
      });

      return Object.values(dailyStats).sort((a, b) => a.date.localeCompare(b.date));
    } catch (error) {
      console.error('Get daily stats error:', error);
      throw error;
    }
  }

  // 获取用户阅读统计（按用户）
  static async getUserReadingStats(limit = 20) {
    try {
      const { data, error } = await supabase
        .from('borrow_records')
        .select(`
          user_phone,
          book:books(*)
        `);

      if (error) throw error;

      // 按用户统计
      const userStats: { [key: string]: { 
        userPhone: string; 
        readCount: number; 
        books: Book[];
        categories: { [key: number]: number };
      } } = {};
      
      data?.forEach(record => {
        const phone = record.user_phone;
        
        if (userStats[phone]) {
          userStats[phone].readCount++;
          if (!userStats[phone].books.find(b => b.id === (record.book as any)?.id)) {
            userStats[phone].books.push(record.book as any);
          }
        } else {
          userStats[phone] = {
            userPhone: phone,
            readCount: 1,
            books: [record.book as unknown as Book],
            categories: {}
          };
        }

        // 统计分类
        const bookData = record.book as any;
        const categoryId = bookData?.category_id;
        if (categoryId) {
          userStats[phone].categories[categoryId] = (userStats[phone].categories[categoryId] || 0) + 1;
        }
      });

      return Object.values(userStats)
        .sort((a, b) => b.readCount - a.readCount)
        .slice(0, limit)
        .map(stat => ({
          ...stat,
          favoriteCategory: Object.entries(stat.categories)
            .sort(([,a], [,b]) => (b as number) - (a as number))[0]?.[0]
        }));
    } catch (error) {
      console.error('Get user reading stats error:', error);
      throw error;
    }
  }

  // 获取时间段统计
  static async getTimeRangeStats(startDate: string, endDate: string) {
    try {
      const { data: borrowRecords, error } = await supabase
        .from('borrow_records')
        .select(`
          *,
          book:books(*, category:categories(*))
        `)
        .gte('borrow_date', startDate)
        .lte('borrow_date', endDate);

      if (error) throw error;

      // 统计各种数据
      const stats = {
        totalBorrows: borrowRecords?.length || 0,
        uniqueUsers: new Set(borrowRecords?.map(r => r.user_phone)).size || 0,
        uniqueBooks: new Set(borrowRecords?.map(r => r.book_id)).size || 0,
        categoryStats: {} as { [key: string]: number },
        dailyStats: {} as { [key: string]: number },
        popularBooks: {} as { [key: number]: { book: Book; count: number } }
      };

      // 按分类统计
      borrowRecords?.forEach(record => {
        const categoryName = record.book.category?.name || '未分类';
        stats.categoryStats[categoryName] = (stats.categoryStats[categoryName] || 0) + 1;

        // 按日期统计
        const dateStr = record.borrow_date.split('T')[0];
        stats.dailyStats[dateStr] = (stats.dailyStats[dateStr] || 0) + 1;

        // 按图书统计
        const bookId = record.book_id;
        if (stats.popularBooks[bookId]) {
          stats.popularBooks[bookId].count++;
        } else {
          stats.popularBooks[bookId] = {
            book: record.book,
            count: 1
          };
        }
      });

      return {
        ...stats,
        popularBooks: Object.values(stats.popularBooks)
          .sort((a, b) => b.count - a.count)
          .slice(0, 10)
      };
    } catch (error) {
      console.error('Get time range stats error:', error);
      throw error;
    }
  }
}