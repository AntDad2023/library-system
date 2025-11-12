import { create } from 'zustand';
import { Book, Category, BorrowRecord } from '../types';

interface LibraryState {
  // 图书相关状态
  books: Book[];
  currentBook: Book | null;
  loading: boolean;
  error: string | null;
  
  // 分类相关状态
  categories: Category[];
  selectedCategory: number | null;
  
  // 搜索和筛选状态
  searchQuery: string;
  statusFilter: 'all' | 'available' | 'borrowed';
  
  // 借阅相关状态
  borrowRecords: BorrowRecord[];
  userPhone: string;
  
  // 分页状态
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  
  // 方法
  setBooks: (books: Book[]) => void;
  setCurrentBook: (book: Book | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  setCategories: (categories: Category[]) => void;
  setSelectedCategory: (categoryId: number | null) => void;
  
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: 'all' | 'available' | 'borrowed') => void;
  
  setBorrowRecords: (records: BorrowRecord[]) => void;
  setUserPhone: (phone: string) => void;
  
  setCurrentPage: (page: number) => void;
  setTotalPages: (pages: number) => void;
  
  // 筛选图书
  getFilteredBooks: () => Book[];
  
  // 重置状态
  resetFilters: () => void;
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  // 初始状态
  books: [],
  currentBook: null,
  loading: false,
  error: null,
  
  categories: [],
  selectedCategory: null,
  
  searchQuery: '',
  statusFilter: 'all',
  
  borrowRecords: [],
  userPhone: '',
  
  currentPage: 1,
  totalPages: 1,
  itemsPerPage: 20,
  
  // 设置方法
  setBooks: (books) => set({ books }),
  setCurrentBook: (currentBook) => set({ currentBook }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  
  setCategories: (categories) => set({ categories }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  
  setBorrowRecords: (borrowRecords) => set({ borrowRecords }),
  setUserPhone: (userPhone) => set({ userPhone }),
  
  setCurrentPage: (currentPage) => set({ currentPage }),
  setTotalPages: (totalPages) => set({ totalPages }),
  
  // 筛选图书
  getFilteredBooks: () => {
    const { books, selectedCategory, searchQuery, statusFilter } = get();
    
    return books.filter(book => {
      // 分类筛选
      if (selectedCategory && book.category_id !== selectedCategory) {
        return false;
      }
      
      // 状态筛选
      if (statusFilter !== 'all' && book.status !== statusFilter) {
        return false;
      }
      
      // 搜索筛选
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const titleMatch = book.title.toLowerCase().includes(query);
        const authorMatch = book.author.toLowerCase().includes(query);
        const codeMatch = book.code.toLowerCase().includes(query);
        
        if (!titleMatch && !authorMatch && !codeMatch) {
          return false;
        }
      }
      
      return true;
    });
  },
  
  // 重置筛选
  resetFilters: () => set({
    selectedCategory: null,
    searchQuery: '',
    statusFilter: 'all',
    currentPage: 1
  })
}));