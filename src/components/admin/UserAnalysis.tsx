import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, BookOpen, TrendingUp, Clock } from 'lucide-react';
import { useAdminAuth } from '../../hooks/useAdminAuth';
import { statisticsApi } from '../../services/statisticsApi';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316'];

interface UserReadingStat {
  userPhone: string;
  readCount: number;
  books: any[];
  favoriteCategory?: string;
}

const UserAnalysis: React.FC = () => {
  const { token } = useAdminAuth();
  const [userReadingStats, setUserReadingStats] = useState<UserReadingStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30');

  useEffect(() => {
    if (token) {
      loadUserAnalysis();
    }
  }, [token, timeRange]);

  const loadUserAnalysis = async () => {
    try {
      setLoading(true);
      const userStatsResponse = await statisticsApi.getUserReadingStats(token!, 50);
      setUserReadingStats(userStatsResponse.data);
    } catch (error) {
      console.error('加载用户分析数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // 计算统计数据
  const totalUsers = userReadingStats.length;
  const totalReadings = userReadingStats.reduce((sum, user) => sum + user.readCount, 0);
  const avgReadings = totalUsers > 0 ? Math.round(totalReadings / totalUsers) : 0;
  const activeUsers = userReadingStats.filter(user => user.readCount > 1).length;

  // 分类偏好统计
  const categoryStats: { [key: string]: number } = {};
  userReadingStats.forEach(user => {
    if (user.favoriteCategory) {
      categoryStats[user.favoriteCategory] = (categoryStats[user.favoriteCategory] || 0) + 1;
    }
  });

  const categoryData = Object.entries(categoryStats).map(([category, count]) => ({
    category,
    count,
    percentage: Math.round((count / totalUsers) * 100)
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">总用户数</p>
              <p className="text-3xl font-bold text-gray-900">{totalUsers}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">总借阅次数</p>
              <p className="text-3xl font-bold text-gray-900">{totalReadings}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">平均借阅</p>
              <p className="text-3xl font-bold text-gray-900">{avgReadings}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-xl">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">活跃用户</p>
              <p className="text-3xl font-bold text-gray-900">{activeUsers}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-xl">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* 图表区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 用户阅读偏好分布 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">用户阅读偏好分布</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category} ${percentage}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 用户阅读量排行 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">用户阅读量排行</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userReadingStats.slice(0, 10)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="userPhone" 
                  stroke="#6b7280"
                  fontSize={12}
                  tickFormatter={(value) => value.slice(0, 3) + '****' + value.slice(-4)}
                />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  formatter={(value) => [value, '借阅次数']}
                  labelFormatter={(value) => `用户: ${value.slice(0, 3) + '****' + value.slice(-4)}`}
                />
                <Bar dataKey="readCount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 详细用户列表 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">用户详细数据</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  用户手机号
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  借阅次数
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  阅读图书数
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  偏好分类
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {userReadingStats.map((user, index) => (
                <tr key={user.userPhone} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {user.userPhone.slice(0, 3) + '****' + user.userPhone.slice(-4)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {user.readCount}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.books.length}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.favoriteCategory || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserAnalysis;