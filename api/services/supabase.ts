import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { Book, Category, BorrowRecord } from '../../src/types';

// 加载环境变量
config();

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Supabase配置缺失，请检查环境变量');
}

export const supabase = createClient(supabaseUrl, supabaseServiceKey);

export class BookService {
  // 获取图书列表
  static async getBooks(query?: {
    category_id?: number;
    search?: string;
    status?: 'available' | 'borrowed';
    page?: number;
    limit?: number;
  }) {
    try {
      let queryBuilder = supabase
        .from('books')
        .select(`*, category:categories(*)`)
        .order('created_at', { ascending: false });

      if (query?.category_id) {
        queryBuilder = queryBuilder.eq('category_id', query.category_id);
      }

      if (query?.search) {
        queryBuilder = queryBuilder.or(`title.ilike.%${query.search}%,author.ilike.%${query.search}%`);
      }

      if (query?.status) {
        queryBuilder = queryBuilder.eq('status', query.status);
      }

      const page = query?.page || 1;
      const limit = query?.limit || 20;
      const start = (page - 1) * limit;

      // 首先获取总数
      const { count, error: countError } = await queryBuilder;
      if (countError) throw countError;

      // 然后获取分页数据
      queryBuilder = queryBuilder.range(start, start + limit - 1);
      const { data, error } = await queryBuilder;

      if (error) throw error;
      
      return {
        books: data as Book[],
        pagination: {
          total: count || 0,
          page,
          limit,
          totalPages: Math.ceil((count || 0) / limit)
        }
      };
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  }

  // 获取单本图书
  static async getBookById(id: number) {
    try {
      const { data, error } = await supabase
        .from('books')
        .select(`*, category:categories(*)`)
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as Book;
    } catch (error) {
      console.error('Error fetching book:', error);
      throw error;
    }
  }

  // 创建图书
  static async createBook(book: Omit<Book, 'id' | 'created_at' | 'updated_at'>) {
    try {
      const { data, error } = await supabase
        .from('books')
        .insert([book])
        .select()
        .single();

      if (error) throw error;
      return data as Book;
    } catch (error) {
      console.error('Error creating book:', error);
      throw error;
    }
  }

  // 更新图书
  static async updateBook(id: number, book: Partial<Book>) {
    try {
      const { data, error } = await supabase
        .from('books')
        .update(book)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as Book;
    } catch (error) {
      console.error('Error updating book:', error);
      throw error;
    }
  }

  // 删除图书
  static async deleteBook(id: number) {
    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting book:', error);
      throw error;
    }
  }
}

export class CategoryService {
  // 获取分类列表
  static async getCategories() {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      return data as Category[];
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  // 获取分类详情
  static async getCategoryById(id: number) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as Category;
    } catch (error) {
      console.error('Error fetching category:', error);
      throw error;
    }
  }

  // 创建分类
  static async createCategory(name: string, description?: string) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([{ name, description }])
        .select()
        .single();

      if (error) throw error;
      return data as Category;
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  // 更新分类
  static async updateCategory(id: number, name: string, description?: string) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .update({ name, description, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as Category;
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  }

  // 删除分类
  static async deleteCategory(id: number) {
    try {
      // 首先将该分类下的图书设置为未分类（category_id = 1）
      const { error: updateError } = await supabase
        .from('books')
        .update({ category_id: 1 })
        .eq('category_id', id);

      if (updateError) throw updateError;

      // 然后删除分类
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }
}

export class BorrowService {
  // 借阅图书
  static async borrowBook(bookId: number, userPhone: string) {
    try {
      // 检查图书是否可借
      const book = await BookService.getBookById(bookId);
      if (book.status !== 'available') {
        throw new Error('图书已被借出');
      }

      // 创建借阅记录
      const { data, error } = await supabase
        .from('borrow_records')
        .insert([{
          book_id: bookId,
          user_phone: userPhone,
          status: 'borrowed'
        }])
        .select(`*, book:books(*)`)
        .single();

      if (error) throw error;
      return data as BorrowRecord;
    } catch (error) {
      console.error('Error borrowing book:', error);
      throw error;
    }
  }

  // 归还图书
  static async returnBook(bookId: number, userPhone: string) {
    try {
      // 查找活跃的借阅记录
      const { data: borrowRecord, error: findError } = await supabase
        .from('borrow_records')
        .select('*')
        .eq('book_id', bookId)
        .eq('user_phone', userPhone)
        .eq('status', 'borrowed')
        .single();

      if (findError || !borrowRecord) {
        throw new Error('未找到借阅记录');
      }

      // 更新借阅记录
      const { data, error } = await supabase
        .from('borrow_records')
        .update({
          status: 'returned',
          return_date: new Date().toISOString()
        })
        .eq('id', borrowRecord.id)
        .select(`*, book:books(*)`)
        .single();

      if (error) throw error;
      return data as BorrowRecord;
    } catch (error) {
      console.error('Error returning book:', error);
      throw error;
    }
  }

  // 获取用户的借阅记录
  static async getUserBorrowRecords(userPhone: string) {
    try {
      const { data, error } = await supabase
        .from('borrow_records')
        .select(`*, book:books(*, category:categories(*))`)
        .eq('user_phone', userPhone)
        .order('borrow_date', { ascending: false });

      if (error) throw error;
      return data as BorrowRecord[];
    } catch (error) {
      console.error('Error fetching user borrow records:', error);
      throw error;
    }
  }

  // 获取所有借阅记录
  static async getAllBorrowRecords() {
    try {
      const { data, error } = await supabase
        .from('borrow_records')
        .select(`*, book:books(*, category:categories(*))`)
        .order('borrow_date', { ascending: false });

      if (error) throw error;
      return data as BorrowRecord[];
    } catch (error) {
      console.error('Error fetching all borrow records:', error);
      throw error;
    }
  }
}