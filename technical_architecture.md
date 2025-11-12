# 图书借阅系统技术架构文档

## 系统架构概述
本系统采用前后端分离架构，前端使用React + TypeScript，后端使用Node.js + Express + TypeScript，数据库采用Supabase云端PostgreSQL数据库。

## 前端架构

### 技术栈
- **React 18**: 现代化的UI库，支持并发特性和自动批处理
- **TypeScript**: 提供类型安全和更好的开发体验
- **Vite**: 快速的构建工具，支持热更新和优化的打包
- **Tailwind CSS**: 实用优先的CSS框架，快速构建现代化界面
- **Zustand**: 轻量级状态管理库，替代Redux
- **React Router v6**: 声明式路由管理

### 组件架构
采用组件化设计，将UI拆分为可复用的组件：
- **Layout组件**: 页面布局框架
- **BookList组件**: 图书列表展示
- **BookCard组件**: 单本图书卡片
- **CategorySidebar组件**: 左侧分类导航
- **SearchBar组件**: 搜索框组件
- **BorrowModal组件**: 借阅弹窗
- **ReturnModal组件**: 归还弹窗

### 状态管理
使用Zustand管理全局状态：
- 图书列表状态
- 分类筛选状态
- 搜索关键词状态
- 用户借阅信息状态

## 后端架构

### 技术栈
- **Node.js**: JavaScript运行时环境
- **Express.js**: 轻量级Web框架
- **TypeScript**: 类型安全的JavaScript超集
- **Supabase**: 云端PostgreSQL数据库服务
- **CORS**: 跨域资源共享中间件
- **Helmet**: 安全中间件

### API设计
采用RESTful API设计原则：
- GET /api/books: 获取图书列表
- GET /api/books/:id: 获取单本图书详情
- POST /api/books: 创建新图书
- PUT /api/books/:id: 更新图书信息
- DELETE /api/books/:id: 删除图书
- GET /api/categories: 获取分类列表
- POST /api/borrow: 借阅图书
- POST /api/return: 归还图书
- GET /api/borrowed: 获取借阅记录

### 中间件设计
- **错误处理中间件**: 统一错误处理和响应格式
- **日志中间件**: 请求日志记录
- **CORS中间件**: 跨域请求处理
- **JSON解析中间件**: 请求体解析

## 数据库架构

### 数据库选择
使用Supabase提供的云端PostgreSQL数据库，具有以下优势：
- 免费额度充足，适合小型项目
- 实时数据同步功能
- 完整的用户认证系统
- 行级安全策略(RLS)
- 自动备份和恢复

### 数据表设计

#### 1. 图书表 (books)
```sql
CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'borrowed')),
  description TEXT,
  cover_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 2. 分类表 (categories)
```sql
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 3. 借阅记录表 (borrow_records)
```sql
CREATE TABLE borrow_records (
  id SERIAL PRIMARY KEY,
  book_id INTEGER REFERENCES books(id),
  user_phone VARCHAR(20) NOT NULL,
  borrow_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  return_date TIMESTAMP,
  status VARCHAR(20) DEFAULT 'borrowed' CHECK (status IN ('borrowed', 'returned')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 索引设计
- books表：在title、author、code字段上创建索引
- categories表：在name字段上创建索引
- borrow_records表：在book_id、user_phone字段上创建索引

## 安全设计

### 前端安全
- 输入验证和 sanitization
- XSS攻击防护
- CSRF令牌验证
- 敏感信息加密存储

### 后端安全
- Helmet中间件设置安全头
- 输入参数验证
- SQL注入防护
- 错误信息脱敏
- API限流和防刷

### 数据库安全
- 行级安全策略(RLS)
- 参数化查询
- 敏感数据加密
- 访问权限控制

## 性能优化

### 前端优化
- 组件懒加载
- 图片懒加载和压缩
- 代码分割和按需加载
- 缓存策略优化
- CDN加速

### 后端优化
- 数据库查询优化
- 连接池管理
- 缓存机制（Redis）
- API响应压缩
- 静态资源优化

### 数据库优化
- 索引优化
- 查询优化
- 数据分页
- 连接池配置

## 部署架构

### 前端部署
- 使用Vercel进行前端部署
- 自动CI/CD流程
- 全球CDN加速
- 自定义域名配置

### 后端部署
- 使用Vercel Functions部署API
- 环境变量管理
- 日志监控和告警
- 自动扩缩容

### 数据库部署
- Supabase云端托管
- 自动备份策略
- 监控和告警
- 性能优化建议

## 监控和日志

### 前端监控
- 错误监控和上报
- 性能指标收集
- 用户行为分析
- 页面加载时间监控

### 后端监控
- API响应时间监控
- 错误率和成功率统计
- 数据库性能监控
- 服务器资源监控

### 日志管理
- 结构化日志记录
- 日志级别管理
- 日志聚合和分析
- 安全事件审计

## 扩展性设计

### 水平扩展
- 无状态服务设计
- 负载均衡支持
- 数据库读写分离
- 缓存集群部署

### 功能扩展
- 插件化架构
- 模块化设计
- 配置化管理
- API版本控制

## 开发规范

### 代码规范
- ESLint代码检查
- Prettier代码格式化
- TypeScript严格模式
- 统一的命名规范

### Git规范
- 分支管理策略
- 提交信息规范
- 代码审查流程
- 版本发布管理

### 测试规范
- 单元测试覆盖率
- 集成测试用例
- 端到端测试
- 性能测试基准