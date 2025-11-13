# GitHub仓库创建和推送指南

## 步骤1：在GitHub网站上创建仓库

1. **登录GitHub**
   - 访问 https://github.com/login
   - 使用您的账户：3912534@qq.com 登录

2. **创建新仓库**
   - 点击右上角的 "+" 按钮
   - 选择 "New repository"
   - 仓库名称：`library-system`
   - 描述：`图书馆借阅系统 - 完整的图书管理解决方案`
   - 选择 **Public**（公开仓库）
   - ✅ 勾选 "Add a README file"
   - ❌ 不要勾选其他选项
   - 点击 "Create repository"

## 步骤2：获取仓库URL

创建完成后，您会看到类似这样的URL：
```
https://github.com/3912534/library-system.git
```

## 步骤3：配置本地Git并推送

在命令行中执行以下命令：

```bash
# 1. 移除旧的远程仓库（如果有）
git remote remove origin

# 2. 添加新的远程仓库（请替换为您的实际仓库URL）
git remote add origin https://github.com/3912534/library-system.git

# 3. 推送到GitHub
git push -u origin main
```

## 步骤4：验证推送成功

1. 访问您的GitHub仓库页面
2. 确认所有文件都已上传
3. 检查最新的提交记录

## 步骤5：连接Vercel自动部署

1. **访问Vercel**
   - 打开 https://vercel.com
   - 使用GitHub账户登录

2. **导入项目**
   - 点击 "New Project"
   - 选择 "Import Git Repository"
   - 找到刚才创建的 `library-system` 仓库
   - 点击 "Import"

3. **配置项目**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **设置环境变量**
   在Vercel项目设置中添加：
   ```
   SUPABASE_URL=https://roapxtpbuisiawvcjcxz.supabase.co
   SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvYXB4dHBidWlzaWF3dmNqY3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MTkyMzksImV4cCI6MjA3ODQ5NTIzOX0.2cOvcTdFFolvA7HFXL_ee6-8eAYkazgnRWqRD6ZkAvU
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvYXB4dHBidWlzaWF3dmNqY3h6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjkxOTIzOSwiZXhwIjoyMDc4NDk1MjM5fQ.arFyinCWydoXcL7Ha59zh2cR7Dri4sVK7N7FazNC-io
   JWT_SECRET=library-admin-secret-key-2025
   NODE_ENV=production
   ```

5. **开始部署**
   - 点击 "Deploy" 按钮
   - 等待部署完成

## 🎯 预期结果

部署成功后，您将获得：
- **访问地址**：`https://library-system-xxx.vercel.app`
- **自动部署**：每次推送到main分支都会自动重新部署
- **完整功能**：用户登录、图书借阅、管理员功能等

## 📞 技术支持

如果在任何步骤遇到问题：
1. 检查GitHub仓库是否创建成功
2. 确认Vercel是否正确连接GitHub
3. 查看构建日志中的具体错误
4. 验证环境变量是否正确设置

---
**完成这些步骤后，您的图书馆借阅系统就能正常访问了！** 🎉