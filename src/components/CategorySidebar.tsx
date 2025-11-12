import React from 'react';
import { BookOpen, Home, Layers, X } from 'lucide-react';
import { useLibraryStore } from '../stores/libraryStore';
import { useCategories } from '../hooks/useBooks';

interface CategorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({ isOpen, onClose }) => {
  const { selectedCategory, setSelectedCategory } = useLibraryStore();
  const { categories, loading } = useCategories();

  const handleCategorySelect = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
    onClose();
  };

  return (
    <>
      {/* 遮罩层 */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* 侧边栏 */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* 头部 */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center">
              <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-lg font-semibold text-gray-900">图书分类</h2>
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 分类列表 */}
          <div className="flex-1 overflow-y-auto p-4">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <nav className="space-y-1">
                {/* 全部图书 */}
                <button
                  onClick={() => handleCategorySelect(null)}
                  className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-all duration-200 ${
                    selectedCategory === null
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Home className={`w-5 h-5 mr-3 ${
                    selectedCategory === null ? 'text-blue-600' : 'text-gray-400'
                  }`} />
                  <span className="font-medium">全部图书</span>
                </button>

                {/* 分类项 */}
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Layers className={`w-5 h-5 mr-3 ${
                      selectedCategory === category.id ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <div className="flex-1">
                      <span className="font-medium block">{category.name}</span>
                      {category.description && (
                        <span className="text-sm text-gray-500 block mt-1">
                          {category.description}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </nav>
            )}
          </div>

          {/* 底部统计 */}
          <div className="p-6 border-t border-gray-100">
            <div className="text-sm text-gray-500">
              <div className="flex justify-between items-center mb-2">
                <span>总分类数</span>
                <span className="font-medium text-gray-900">{categories.length}</span>
              </div>
              {selectedCategory && (
                <div className="flex justify-between items-center">
                  <span>当前分类</span>
                  <span className="font-medium text-blue-600">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategorySidebar;