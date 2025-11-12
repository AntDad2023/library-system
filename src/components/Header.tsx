import React, { useState } from 'react';
import { Menu, X, BookOpen, Search, User, History } from 'lucide-react';
import { useLibraryStore } from '../stores/libraryStore';
import { useBorrow } from '../hooks/useBorrow';
import LoginModal from './LoginModal';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { userPhone, setUserPhone } = useLibraryStore();
  const { getUserBorrowRecords } = useBorrow();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showBorrowHistory, setShowBorrowHistory] = useState(false);
  const [borrowRecords, setBorrowRecords] = useState([]);

  const handleLoginSuccess = () => {
    // 登录成功后的处理
    setShowUserMenu(false);
  };

  const handleViewHistory = async () => {
    if (!userPhone) {
      setShowLoginModal(true);
      return;
    }

    try {
      const records = await getUserBorrowRecords(userPhone);
      setBorrowRecords(records);
      setShowBorrowHistory(true);
    } catch (error) {
      console.error('获取借阅记录失败:', error);
    }
  };

  const handleLogout = () => {
    setUserPhone('');
    setShowUserMenu(false);
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* 左侧 */}
          <div className="flex items-center">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="flex items-center ml-4 lg:ml-0">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <div className="ml-3">
                <h1 className="text-xl font-bold text-gray-900">图书借阅系统</h1>
                <p className="text-sm text-gray-500">现代化的图书管理平台</p>
              </div>
            </div>
          </div>

          {/* 右侧用户菜单 */}
          <div className="flex items-center space-x-4">
            {/* 搜索按钮（移动端） */}
            <button className="lg:hidden p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* 借阅历史 */}
            <button
              onClick={handleViewHistory}
              className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:block text-sm">借阅历史</span>
            </button>

            {/* 用户菜单 */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:block text-sm">
                  {userPhone ? userPhone.slice(0, 3) + '****' + userPhone.slice(-4) : '未登录'}
                </span>
              </button>

              {/* 用户下拉菜单 */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  {userPhone ? (
                    <>
                      <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                        当前用户: {userPhone.slice(0, 3) + '****' + userPhone.slice(-4)}
                      </div>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          handleViewHistory();
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        我的借阅历史
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        退出登录
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-100">
                        未登录状态
                      </div>
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          setShowLoginModal(true);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        登录/注册
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 统一登录弹窗 */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* 借阅历史弹窗 */}
      {showBorrowHistory && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowBorrowHistory(false)} />
            <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">借阅历史</h3>
                <button
                  onClick={() => setShowBorrowHistory(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {borrowRecords.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <History className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>暂无借阅记录</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {borrowRecords.map((record: any) => (
                      <div key={record.id} className="border border-gray-200 rounded-xl p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-gray-900">{record.book.title}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            record.status === 'borrowed' 
                              ? 'bg-orange-100 text-orange-800' 
                              : 'bg-green-100 text-green-800'
                          }`}>
                            {record.status === 'borrowed' ? '借阅中' : '已归还'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{record.book.author}</p>
                        <div className="text-xs text-gray-500">
                          <p>借阅时间: {new Date(record.borrow_date).toLocaleString()}</p>
                          {record.return_date && (
                            <p>归还时间: {new Date(record.return_date).toLocaleString()}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;