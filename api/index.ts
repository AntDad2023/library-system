import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  borrowBook,
  returnBook,
  getUserBorrowRecords,
  getAllBorrowRecords
} from './controllers/books';
import {
  adminLogin,
  getAdminProfile,
  getUserLoginRecords,
  getAdminActionLogs,
  getSystemStatistics,
  authenticateAdmin
} from './controllers/admin';
import { adminLoginTest } from './controllers/admin-test';
import {
  getPopularBooks,
  getUserPreferences,
  getDailyStats,
  getUserReadingStats,
  getTimeRangeStats
} from './controllers/statistics';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://library-system-7aezxmpd3-antdad2023s-projects.vercel.app', 'https://*.vercel.app'] 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// 日志中间件
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ 
    success: true, 
    message: '图书借阅系统API服务运行正常',
    timestamp: new Date().toISOString()
  });
});

// 图书相关路由
app.get('/api/books', getBooks);
app.get('/api/books/:id', getBookById);
app.post('/api/books', authenticateAdmin, createBook);
app.put('/api/books/:id', authenticateAdmin, updateBook);
app.delete('/api/books/:id', authenticateAdmin, deleteBook);

// 分类相关路由
app.get('/api/categories', getCategories);
app.get('/api/categories/:id', getCategoryById);
app.post('/api/categories', authenticateAdmin, createCategory);
app.put('/api/categories/:id', authenticateAdmin, updateCategory);
app.delete('/api/categories/:id', authenticateAdmin, deleteCategory);

// 借阅相关路由
app.post('/api/borrow', borrowBook);
app.post('/api/return', returnBook);
app.get('/api/borrow-records/user', getUserBorrowRecords);
app.get('/api/borrow-records', getAllBorrowRecords);

// 管理员相关路由（公开）
app.post('/api/admin/login', adminLogin); // 使用正式的管理员登录

// 管理员相关路由（需要认证）
app.get('/api/admin/profile', authenticateAdmin, getAdminProfile);
app.get('/api/admin/user-login-records', authenticateAdmin, getUserLoginRecords);
app.get('/api/admin/action-logs', authenticateAdmin, getAdminActionLogs);
app.get('/api/admin/statistics', authenticateAdmin, getSystemStatistics);

// 统计分析路由（需要认证）
app.get('/api/stats/popular-books', authenticateAdmin, getPopularBooks);
app.get('/api/stats/user-preferences', authenticateAdmin, getUserPreferences);
app.get('/api/stats/daily', authenticateAdmin, getDailyStats);
app.get('/api/stats/user-reading', authenticateAdmin, getUserReadingStats);
app.get('/api/stats/time-range', authenticateAdmin, getTimeRangeStats);

// 错误处理中间件
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: '服务器内部错误',
    message: process.env.NODE_ENV === 'development' ? err.message : '请稍后重试'
  });
});

// 404处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: '接口不存在'
  });
});

// Vercel serverless环境适配
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 图书借阅系统API服务启动成功`);
    console.log(`📡 服务地址: http://localhost:${PORT}`);
    console.log(`📚 API文档: http://localhost:${PORT}/api/health`);
  });
}

export default app;