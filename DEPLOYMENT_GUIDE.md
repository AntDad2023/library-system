# 图书馆借阅网站部署指南

## 🚀 部署前准备

### 1. 环境变量配置
在Vercel项目设置中，需要添加以下环境变量：

```bash
# Supabase配置
SUPABASE_URL=你的Supabase项目URL
SUPABASE_ANON_KEY=你的Supabase匿名密钥
SUPABASE_SERVICE_ROLE_KEY=你的Supabase服务角色密钥
JWT_SECRET=你的JWT密钥（至少32位随机字符串）

# 应用配置
NODE_ENV=production
PORT=3001
```

### 2. 数据库准备
确保你的Supabase数据库已经运行，并且包含以下表结构：
- books（图书表）
- categories（分类表）
- borrow_records（借阅记录表）
- admin_users（管理员用户表）

### 3. 管理员账户
默认管理员账户：
- 用户名：admin
- 密码：admin

## 📋 部署步骤

### 步骤1：连接GitHub仓库
1. 登录Vercel控制台
2. 点击"New Project"
3. 选择你的GitHub仓库
4. 点击"Import"

### 步骤2：配置环境变量
1. 在项目设置页面
2. 找到"Environment Variables"部分
3. 添加上述所有环境变量
4. 点击"Save"

### 步骤3：部署
1. 点击"Deploy"按钮
2. 等待构建完成（通常需要2-5分钟）
3. 部署完成后，Vercel会提供访问链接

## 🔧 构建配置说明

### vercel.json 配置
```json
{
  "version": 2,
  "functions": {
    "api/index.ts": {
      "runtime": "nodejs18.x",
      "maxDuration": 30
    }
  },
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    },
    {
      "src": "api/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/index.ts"
    },
    {
      "src": "/assets/(.*)",
      "dest": "/dist/assets/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/dist/$1"
    }
  ]
}
```

### 构建脚本
```json
{
  "scripts": {
    "build": "vite build"
  }
}
```

## ✅ 部署后验证

### 功能测试清单
- [ ] 访问首页，显示图书列表
- [ ] 用户登录功能（手机号登录）
- [ ] 图书搜索和筛选
- [ ] 借阅功能
- [ ] 管理员登录（admin/admin）
- [ ] 后台管理功能
- [ ] 数据统计图表

### API测试
```bash
# 测试健康检查
curl https://your-domain.vercel.app/api/health

# 测试管理员登录
curl -X POST https://your-domain.vercel.app/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

## 🚨 常见问题解决

### 1. 构建失败
- 检查环境变量是否正确设置
- 确认所有依赖项已安装
- 查看构建日志获取详细错误信息

### 2. API 404错误
- 确认路由配置正确
- 检查API文件路径是否正确

### 3. 数据库连接失败
- 确认Supabase URL和密钥正确
- 检查数据库网络访问权限
- 确认数据库表结构完整

### 4. 管理员登录失败
- 确认管理员账户存在于数据库中
- 检查JWT密钥配置
- 查看登录接口返回的错误信息

## 📞 技术支持
如果部署过程中遇到问题：
1. 查看Vercel构建日志
2. 检查浏览器控制台错误
3. 验证API接口响应
4. 确认数据库连接状态

## 🎯 部署成功标志
- ✅ 网站可以正常访问
- ✅ 用户功能正常工作
- ✅ 管理员功能正常
- ✅ 数据库读写正常
- ✅ 所有API接口响应正常