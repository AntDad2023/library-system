import { Book, Category, BorrowRecord, ApiResponse } from '../types';

const API_BASE_URL = import.meta.env.PROD ? '/api' : (import.meta.env.VITE_API_URL || 'http://localhost:3001/api');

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

// 图书相关API
export const bookApi = {
  // 获取图书列表
  getBooks: (query?: {
    category_id?: number;
    search?: string;
    status?: 'available' | 'borrowed';
    page?: number;
    limit?: number;
  }) => {
    const params = new URLSearchParams();
    if (query?.category_id) params.append('category_id', query.category_id.toString());
    if (query?.search) params.append('search', query.search);
    if (query?.status) params.append('status', query.status);
    if (query?.page) params.append('page', query.page.toString());
    if (query?.limit) params.append('limit', query.limit.toString());

    return fetchApi<{
      success: boolean; 
      data: {
        books: Book[];
        pagination: {
          total: number;
          page: number;
          limit: number;
          totalPages: number;
        };
      };
      message?: string;
    }>(`/books?${params.toString()}`);
  },

  // 获取图书详情
  getBookById: (id: number) => {
    return fetchApi<{ success: boolean; data: Book; message?: string }>(`/books/${id}`);
  },

  // 创建图书
  createBook: (book: Omit<Book, 'id' | 'created_at' | 'updated_at'>) => {
    return fetchApi<{ success: boolean; data: Book; message?: string }>('/books', {
      method: 'POST',
      body: JSON.stringify(book),
    });
  },

  // 更新图书
  updateBook: (id: number, book: Partial<Book>) => {
    return fetchApi<{ success: boolean; data: Book; message?: string }>(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(book),
    });
  },

  // 删除图书
  deleteBook: (id: number) => {
    return fetchApi<{ success: boolean; message?: string }>(`/books/${id}`, {
      method: 'DELETE',
    });
  },
};

// 分类相关API
export const categoryApi = {
  // 获取分类列表
  getCategories: () => {
    return fetchApi<{ success: boolean; data: Category[]; message?: string }>('/categories');
  },

  // 获取分类详情
  getCategoryById: (id: number) => {
    return fetchApi<{ success: boolean; data: Category; message?: string }>(`/categories/${id}`);
  },
};

// 借阅相关API
export const borrowApi = {
  // 借阅图书
  borrowBook: (bookId: number, userPhone: string) => {
    return fetchApi<{ success: boolean; data: BorrowRecord; message?: string }>('/borrow', {
      method: 'POST',
      body: JSON.stringify({ book_id: bookId, user_phone: userPhone }),
    });
  },

  // 归还图书
  returnBook: (bookId: number, userPhone: string) => {
    return fetchApi<{ success: boolean; data: BorrowRecord; message?: string }>('/return', {
      method: 'POST',
      body: JSON.stringify({ book_id: bookId, user_phone: userPhone }),
    });
  },

  // 获取用户借阅记录
  getUserBorrowRecords: (phone: string) => {
    return fetchApi<{ success: boolean; data: BorrowRecord[]; message?: string }>(
      `/borrow-records/user?phone=${encodeURIComponent(phone)}`
    );
  },

  // 获取所有借阅记录
  getAllBorrowRecords: () => {
    return fetchApi<{ success: boolean; data: BorrowRecord[]; message?: string }>('/borrow-records');
  },
};