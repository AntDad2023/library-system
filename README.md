<<<<<<< HEAD
# 图书借阅系统

一个现代化的图书借阅管理系统，采用前后端分离架构，使用React + TypeScript + Express + Supabase技术栈。

## 功能特性

### 核心功能
- 📚 **图书展示**：左侧分类导航，中间搜索+图书列表展示
- 🔍 **图书搜索**：支持按书名、作者、编码搜索
- 📖 **图书管理**：管理图书基本信息（书名、作者、编码、分类）
- 📱 **借阅功能**：用户输入手机号即可借阅图书
- ↩️ **归还功能**：根据手机号或图书编码归还图书

### 技术特点
- 🎨 **现代UI设计**：苹果风格简约设计，响应式布局
- ⚡ **高性能**：React 18 + Vite构建，加载速度快
- 🔒 **安全可靠**：Supabase云端数据库，完整的权限控制
- 📱 **移动端友好**：完美适配手机、平板、桌面设备

## 技术栈

### 前端
- React 18 + TypeScript
- Vite 构建工具
- Tailwind CSS 样式框架
- Zustand 状态管理
- React Router 路由管理
- Lucide React 图标库

### 后端
- Node.js + Express + TypeScript
- Supabase 云端数据库
- RESTful API 设计

### 数据库
- Supabase (PostgreSQL)
- 免费云端托管
- 实时数据同步
- 完整的权限控制

## 快速开始

### 环境要求
- Node.js 18+
- pnpm (推荐) 或 npm

### 安装依赖
```bash
pnpm install
```

### 环境配置
创建 `.env` 文件，配置以下环境变量：
```env
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 启动开发服务器
```bash
# 同时启动前端和后端
pnpm dev

# 单独启动前端
pnpm dev:web

# 单独启动后端
pnpm dev:api
```

### 构建生产版本
```bash
pnpm build
```

## API 接口文档

### 图书相关接口
- `GET /api/books` - 获取图书列表
- `GET /api/books/:id` - 获取图书详情
- `POST /api/books` - 创建图书
- `PUT /api/books/:id` - 更新图书
- `DELETE /api/books/:id` - 删除图书

### 分类相关接口
- `GET /api/categories` - 获取分类列表
- `GET /api/categories/:id` - 获取分类详情

### 借阅相关接口
- `POST /api/borrow` - 借阅图书
- `POST /api/return` - 归还图书
- `GET /api/borrow-records/user?phone=xxx` - 获取用户借阅记录
- `GET /api/borrow-records` - 获取所有借阅记录

## 项目结构

```
library-system/
├── src/                    # 前端代码
│   ├── components/         # 组件
│   ├── pages/             # 页面
│   ├── hooks/             # 自定义Hooks
│   ├── stores/            # 状态管理
│   ├── services/          # API服务
│   ├── types/             # 类型定义
│   └── utils/             # 工具函数
├── api/                    # 后端代码
│   ├── controllers/       # 控制器
│   ├── services/          # 服务层
│   └── middleware/        # 中间件
├── supabase/              # 数据库配置
└── migrations/            # 数据库迁移文件
```

## 功能截图

### 主界面
- 左侧分类导航
- 顶部搜索栏
- 图书网格展示
- 状态筛选功能

### 借阅流程
- 点击借阅按钮
- 输入手机号
- 确认借阅信息
- 借阅成功提示

### 归还流程
- 点击归还按钮
- 输入手机号
- 确认归还信息
- 归还成功提示

## 部署指南

### Vercel 部署（推荐）
1. 连接 GitHub 仓库到 Vercel
2. 配置环境变量
3. 自动部署

### 其他平台部署
- 支持任何支持 Node.js 的平台
- 需要配置环境变量和数据库连接

## 开发规范

### 代码规范
- 使用 TypeScript 严格模式
- 遵循 ESLint 配置
- 统一的代码格式化

### Git 规范
- 清晰的分支管理
- 规范的提交信息
- 代码审查流程

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交代码
4. 创建 Pull Request

## 许可证

MIT License

## 联系方式

如有问题或建议，请通过以下方式联系：
- 邮箱：your-email@example.com
- GitHub Issues

## 更新日志

### v1.0.0 (2024-11-12)
- ✨ 初始版本发布
- 📚 图书管理功能
- 🔍 搜索和筛选功能
- 📱 借阅和归还功能
- 🎨 现代化UI设计
- 🔒 完整的权限控制
=======
# library-system
>>>>>>> 118ad62b7d29015dac48c4bc88d95d3e86330b61
