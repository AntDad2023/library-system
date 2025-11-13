#!/bin/bash

# 手动部署脚本 - 适用于Vercel CLI部署问题

echo "🚀 开始手动部署图书馆借阅系统..."

# 1. 构建项目
echo "📦 构建前端项目..."
npm run build

# 2. 检查构建结果
if [ -d "dist" ]; then
    echo "✅ 前端构建成功"
else
    echo "❌ 前端构建失败"
    exit 1
fi

# 3. 尝试直接通过Vercel API部署（需要手动操作）
echo ""
echo "⚠️  由于Git配置问题，请手动完成以下步骤："
echo ""
echo "1. 访问 https://vercel.com/dashboard"
echo "2. 找到 library-system 项目"
echo "3. 点击 'Deploy' 或 'Redeploy' 按钮"
echo "4. 选择 'Use Existing Git Repository'"
echo "5. 选择 main 分支"
echo ""
echo "或者使用Vercel CLI的替代方法："
echo "npx vercel --prod --yes --force"
echo ""

# 4. 显示项目信息
echo "📋 项目信息："
echo "- 项目路径: $(pwd)"
echo "- 构建目录: dist/"
echo "- API目录: api/"
echo "- 预期域名: https://library-system-7aezxmpd3-antdad2023s-projects.vercel.app"
echo ""

# 5. 测试本地API
echo "🔧 测试本地API..."
curl -s http://localhost:3001/api/health > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✅ 本地API运行正常"
else
    echo "⚠️  本地API未运行，但不影响部署"
fi

echo ""
echo "🎯 部署准备完成！请按上述步骤手动操作。"