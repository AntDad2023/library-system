import React, { useState } from 'react';
import { BarChart3, Book, Users, Clock, TrendingUp, LogOut, LayoutDashboard, BookOpen, FolderOpen, UserCheck, FileText } from 'lucide-react';
import { useAdminAuth } from '../../hooks/useAdminAuth';
import AdminDashboard from './AdminDashboard';
import BookManagement from './BookManagement';
import CategoryManagement from './CategoryManagement';
import UserAnalysis from './UserAnalysis';

const AdminLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { admin, logout } = useAdminAuth();

  const menuItems = [
    { id: 'dashboard', label: '数据仪表板', icon: LayoutDashboard },
    { id: 'books', label: '图书管理', icon: Book },
    { id: 'categories', label: '分类管理', icon: FolderOpen },
    { id: 'users', label: '用户分析', icon: UserCheck },
  ];

  const handleLogout = () => {
    if (window.confirm('确定要退出管理员登录吗？')) {
      logout();
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'books':
        return <BookManagement />;
      case 'categories':
        return <CategoryManagement />;
      case 'users':
        return <UserAnalysis />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 侧边栏 */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">管理后台</h2>
              <p className="text-sm text-gray-500">{admin?.username}</p>
            </div>
          </div>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-left transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          
          <div className="mt-8 pt-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-left text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>退出登录</span>
            </button>
          </div>
        </nav>
      </div>

      {/* 主内容区域 */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              {menuItems.find(item => item.id === activeTab)?.label}
            </h1>
            <p className="text-gray-600 mt-2">
              {activeTab === 'dashboard' && '查看系统整体数据概览'}
              {activeTab === 'books' && '管理图书信息，包括上架、下架、编辑等操作'}
              {activeTab === 'categories' && '管理图书分类，包括添加、编辑、删除等操作'}
              {activeTab === 'users' && '分析用户阅读行为和偏好'}
            </p>
          </div>

          {/* 内容区域 */}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;