import React, { useState } from 'react';
import { X, Phone, User, Calendar, Book, CheckCircle } from 'lucide-react';
import { Book as BookType } from '../types';
import { useBorrow } from '../hooks/useBorrow';

interface ReturnModalProps {
  book: BookType;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const ReturnModal: React.FC<ReturnModalProps> = ({ book, isOpen, onClose, onSuccess }) => {
  const [phone, setPhone] = useState('');
  const { returnBook, loading } = useBorrow();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phone.trim()) {
      return;
    }

    try {
      await returnBook(book.id, phone);
      setPhone('');
      onSuccess?.();
      onClose();
    } catch (error) {
      // 错误处理已在Hook中完成
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4">
        {/* 遮罩层 */}
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        {/* 模态框 */}
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 transform transition-all">
          {/* 头部 */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-900">归还图书</h3>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 图书信息 */}
          <div className="p-6 bg-green-50">
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-1">{book.title}</h4>
                <div className="flex items-center text-gray-600 text-sm mb-2">
                  <User className="w-4 h-4 mr-1" />
                  <span>{book.author}</span>
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <Book className="w-4 h-4 mr-1" />
                  <span>编码: {book.code}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 表单 */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="mb-6">
              <label htmlFor="return-phone" className="block text-sm font-medium text-gray-700 mb-2">
                手机号码
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="tel"
                  id="return-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                  placeholder="请输入借阅时的手机号码"
                  required
                  pattern="1[3-9]\d{9}"
                  maxLength={11}
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                请输入借阅时登记的手机号码进行归还
              </p>
            </div>

            {/* 归还须知 */}
            <div className="mb-6 p-4 bg-green-50 rounded-xl">
              <div className="flex">
                <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="ml-3">
                  <h5 className="text-sm font-medium text-green-900 mb-1">归还须知</h5>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• 请确保图书完好无损</li>
                    <li>• 归还后图书将重新进入可借阅状态</li>
                    <li>• 如有损坏请及时告知管理员</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 按钮 */}
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={loading || !phone.trim()}
                className="flex-1 px-4 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    处理中...
                  </div>
                ) : (
                  '确认归还'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReturnModal;