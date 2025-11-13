# GitHub仓库创建完成后的推送命令

请先完成以下步骤：

## 1. 手动创建GitHub仓库
1. 访问 https://github.com/new
2. 登录账户：3912534@qq.com
3. 创建仓库：library-system
4. 创建完成后复制仓库URL

## 2. 推送代码到GitHub

创建完成后，在终端执行：

```bash
git remote remove origin
git remote add origin https://github.com/3912534/library-system.git
git push -u origin main
```

## 3. 连接Vercel自动部署

1. 访问 https://vercel.com
2. 使用GitHub登录
3. 点击 "New Project"
4. 选择 "Import Git Repository"
5. 找到 library-system 仓库
6. 配置环境变量并部署

## 4. 环境变量配置

在Vercel项目设置中添加：
```
SUPABASE_URL=https://roapxtpbuisiawvcjcxz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvYXB4dHBidWlzaWF3dmNqY3h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MTkyMzksImV4cCI6MjA3ODQ5NTIzOX0.2cOvcTdFFolvA7HFXL_ee6-8eAYkazgnRWqRD6ZkAvU
JWT_SECRET=library-admin-secret-key-2025
NODE_ENV=production
```

完成GitHub仓库创建后，请告诉我，我会帮您执行推送命令！