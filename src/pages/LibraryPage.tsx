import React, { useState } from 'react';
import { Toaster } from 'sonner';
import { BookOpen, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import CategorySidebar from '../components/CategorySidebar';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import BorrowModal from '../components/BorrowModal';
import ReturnModal from '../components/ReturnModal';
import { useLibraryStore } from '../stores/libraryStore';
import { useBooks } from '../hooks/useBooks';
import { Book } from '../types';

const LibraryPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [borrowModalOpen, setBorrowModalOpen] = useState(false);
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  
  const { books, loading, error, refetch: refetchBooks, getFilteredBooks } = useBooks();
  const filteredBooks = getFilteredBooks();

  const handleBorrow = (book: Book) => {
    setSelectedBook(book);
    setBorrowModalOpen(true);
  };

  const handleReturn = (book: Book) => {
    setSelectedBook(book);
    setReturnModalOpen(true);
  };

  const handleBorrowSuccess = () => {
    refetchBooks();
  };

  const handleReturnSuccess = () => {
    refetchBooks();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* 主体内容 */}
      <div className="flex">
        {/* 左侧分类导航 */}
        <CategorySidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />

        {/* 主内容区域 */}
        <div className="flex-1 lg:ml-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* 搜索栏 */}
            <SearchBar className="mb-8" />

            {/* 统计信息 */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    图书列表
                  </h2>
                  <p className="text-gray-600">
                    共找到 {filteredBooks.length} 本图书
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      可借阅
                    </span>
                    <span className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      已借出
                    </span>
                  </div>
                  <Link
                    to="/admin/login"
                    className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:block">管理后台</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* 图书网格 */}
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">正在加载图书...</span>
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">加载失败</h3>
                <p className="text-gray-500">{error}</p>
                <button
                  onClick={() => refetchBooks()}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  重新加载
                </button>
              </div>
            ) : filteredBooks.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">暂无图书</h3>
                <p className="text-gray-500">
                  没有找到符合条件的图书，请尝试调整搜索条件
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onBorrow={handleBorrow}
                    onReturn={handleReturn}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 借阅弹窗 */}
      {selectedBook && (
        <BorrowModal
          book={selectedBook}
          isOpen={borrowModalOpen}
          onClose={() => setBorrowModalOpen(false)}
          onSuccess={handleBorrowSuccess}
        />
      )}

      {/* 归还弹窗 */}
      {selectedBook && (
        <ReturnModal
          book={selectedBook}
          isOpen={returnModalOpen}
          onClose={() => setReturnModalOpen(false)}
          onSuccess={handleReturnSuccess}
        />
      )}

      {/* Toast通知 */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '16px',
          },
        }}
      />
    </div>
  );
};

export default LibraryPage;