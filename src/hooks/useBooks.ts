import { useState, useEffect } from 'react';
import { bookApi, categoryApi } from '../services/api';
import { useLibraryStore } from '../stores/libraryStore';
import { Book, Category } from '../types';

export const useBooks = () => {
  const { 
    books, 
    setBooks, 
    setLoading, 
    setError,
    selectedCategory,
    searchQuery,
    statusFilter,
    currentPage,
    setCurrentPage,
    setTotalPages
  } = useLibraryStore();

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await bookApi.getBooks({
        category_id: selectedCategory || undefined,
        search: searchQuery || undefined,
        status: statusFilter === 'all' ? undefined : statusFilter,
        page: currentPage,
        limit: 20
      });

      if (response.success) {
        setBooks(response.data.books);
        // 使用真实分页数据
        setTotalPages(response.data.pagination.totalPages);
      }
    } catch (error) {
      console.error('获取图书失败:', error);
      setError('获取图书失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [selectedCategory, searchQuery, statusFilter, currentPage]);

  return {
    books,
    loading: useLibraryStore(state => state.loading),
    error: useLibraryStore(state => state.error),
    refetch: fetchBooks,
    getFilteredBooks: useLibraryStore(state => state.getFilteredBooks)
  };
};

export const useCategories = () => {
  const { categories, setCategories } = useLibraryStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await categoryApi.getCategories();
      if (response.success) {
        setCategories(response.data);
      }
    } catch (error) {
      console.error('获取分类失败:', error);
      setError('获取分类失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
    refetch: fetchCategories
  };
};