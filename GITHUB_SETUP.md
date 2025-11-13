# GitHub仓库创建和推送指南

## 步骤1：创建GitHub仓库
1. 访问 https://github.com/new
2. 仓库名称：library-system
3. 描述：现代化图书借阅管理系统
4. 选择 Public
5. 不要初始化README
6. 点击 Create repository

## 步骤2：推送本地代码
创建仓库后，复制下面的命令（替换YOUR_USERNAME为你的GitHub用户名）：

```bash
git remote add origin https://github.com/YOUR_USERNAME/library-system.git
git branch -M main
git push -u origin main
```

## 步骤3：部署到Vercel
1. 访问 https://vercel.com
2. 点击 New Project
3. 选择刚刚创建的 library-system 仓库
4. 配置环境变量（见DEPLOYMENT_GUIDE.md）
5. 点击 Deploy

## 一键推送脚本（Windows）
运行 push-to-github.bat 文件，按提示操作

## 一键推送脚本（Mac/Linux）
运行 push-to-github.sh 文件，按提示操作