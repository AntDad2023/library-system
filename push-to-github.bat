@echo off
echo 🚀 图书馆借阅系统 - GitHub推送工具
echo.

set /p username=请输入你的GitHub用户名: 
set /p repo_name=请输入仓库名称（默认: library-system）: 
if "%repo_name%"=="" set repo_name=library-system

echo.
echo 📋 正在配置Git仓库...
git remote add origin https://github.com/%username%/%repo_name%.git
git branch -M main

echo.
echo 📦 正在推送代码到GitHub...
git push -u origin main

if %errorlevel% equ 0 (
    echo ✅ 代码推送成功！
    echo.
    echo 🌐 你的仓库地址: https://github.com/%username%/%repo_name%
    echo.
    echo 🚀 接下来部署到Vercel:
    echo 1. 访问 https://vercel.com
    echo 2. 点击 New Project
    echo 3. 选择 %repo_name% 仓库
    echo 4. 配置环境变量并部署
) else (
    echo ❌ 推送失败，请检查:
    echo - GitHub用户名是否正确
    echo - 仓库是否已创建
    echo - 网络连接是否正常
)

echo.
pause