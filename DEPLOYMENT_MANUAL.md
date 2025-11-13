# Vercel 手动部署指南

## 🚀 快速部署步骤

由于Vercel CLI的Git权限问题，我们可以通过以下方式重新部署：

### 方法1：通过Vercel Dashboard手动部署

1. **访问Vercel控制台**
   - 打开 https://vercel.com/dashboard
   - 登录您的账户

2. **找到项目**
   - 找到 `library-system-7aezxmpd3-antdad2023s-projects` 项目
   - 点击进入项目详情页

3. **重新部署**
   - 点击右上角的 "Redeploy" 按钮
   - 选择 "Use Existing Git Repository"
   - 确认使用 main 分支
   - 等待部署完成

### 方法2：创建新项目部署

1. **创建新项目**
   - 点击 "New Project"
   - 选择 "Import Git Repository"
   - 如果GitHub连接有问题，选择 "Upload" 或 "Clone"

2. **上传代码**
   - 下载当前项目为ZIP文件
   - 上传到Vercel
   - 配置构建设置：
     - Framework: Vite
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

### 方法3：使用Vercel CLI的替代方案

```bash
# 确保已登录
npx vercel login

# 强制重新部署
npx vercel --prod --force --yes

# 如果仍然失败，尝试重置项目
npx vercel --prod --force --yes --cwd=.
```

## 🔧 当前项目配置

- **前端构建**: `npm run build` → `dist/`
- **后端API**: `api/index.ts` → Serverless Function
- **环境变量**: 需要在Vercel控制台配置
- **域名**: https://library-system-7aezxmpd3-antdad2023s-projects.vercel.app

## ✅ 验证部署成功

部署完成后，请测试以下功能：

1. **访问主页**: https://library-system-7aezxmpd3-antdad2023s-projects.vercel.app
2. **测试API**: https://library-system-7aezxmpd3-antdad2023s-projects.vercel.app/api/health
3. **用户登录**: 使用手机号测试用户登录功能
4. **管理员功能**: 使用用户名/密码测试管理员登录

## 🛠️ 环境变量配置

在Vercel项目设置中，确保配置以下环境变量：

```
SUPABASE_URL=https://roapxtpbuisiawvcjcxz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvYXB4dHBidWlzaWF3dmNqY3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MTkyMzksImV4cCI6MjA3ODQ5NTIzOX0.2cOvcTdFFolvA7HFXL_ee6-8eAYkazgnRWqRD6ZkAvU
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvYXB4dHBidWlzaWF3dmNqY3h6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjkxOTIzOSwiZXhwIjoyMDc4NDk1MjM5fQ.arFyinCWydoXcL7Ha59zh2cR7Dri4sVK7N7FazNC-io
JWT_SECRET=library-admin-secret-key-2025
NODE_ENV=production
```

## 📞 技术支持

如果仍然遇到问题：

1. **检查Vercel状态**: https://www.vercel-status.com/
2. **查看构建日志**: Vercel控制台 → Project → Deployments → View Logs
3. **测试API**: 使用curl或Postman测试API端点
4. **联系支持**: Vercel官方支持或查看文档

---

**当前状态**: ✅ 项目构建完成，等待重新部署
**下一步**: 请使用方法1或方法2完成部署