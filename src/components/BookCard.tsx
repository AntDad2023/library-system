import React from 'react';
import { Book, BookOpen, User, Calendar, Clock } from 'lucide-react';
import { Book as BookType } from '../types';

interface BookCardProps {
  book: BookType;
  onBorrow: (book: BookType) => void;
  onReturn: (book: BookType) => void;
  className?: string;
}

const BookCard: React.FC<BookCardProps> = ({ book, onBorrow, onReturn, className = '' }) => {
  const isAvailable = book.status === 'available';
  const categoryName = book.category?.name || '未分类';

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 ${className}`}>
      {/* 图书封面 */}
      <div className="aspect-[3/4] bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={book.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-blue-300" />
          </div>
        )}
        
        {/* 状态标签 */}
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            isAvailable 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {isAvailable ? '可借阅' : '已借出'}
          </span>
        </div>
      </div>

      {/* 图书信息 */}
      <div className="p-5">
        {/* 分类标签 */}
        <div className="mb-2">
          <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium">
            {categoryName}
          </span>
        </div>

        {/* 标题 */}
        <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2">
          {book.title}
        </h3>

        {/* 作者 */}
        <div className="flex items-center text-gray-600 mb-3">
          <User className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">{book.author}</span>
        </div>

        {/* 图书编码 */}
        <div className="flex items-center text-gray-500 mb-4">
          <Book className="w-4 h-4 mr-2" />
          <span className="text-sm font-mono">{book.code}</span>
        </div>

        {/* 描述 */}
        {book.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {book.description}
          </p>
        )}

        {/* 操作按钮 */}
        <div className="flex gap-2">
          {isAvailable ? (
            <button
              onClick={() => onBorrow(book)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              借阅
            </button>
          ) : (
            <button
              onClick={() => onReturn(book)}
              className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-xl text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              归还
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookCard;