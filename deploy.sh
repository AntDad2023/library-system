#!/bin/bash

echo "🚀 开始部署图书馆借阅系统到Vercel..."

# 检查是否已登录Vercel
echo "📋 检查Vercel CLI状态..."
npx vercel whoami

if [ $? -ne 0 ]; then
    echo "❌ 请先登录Vercel:"
    echo "   1. 运行: npx vercel login"
    echo "   2. 或者访问: https://vercel.com/login"
    exit 1
fi

# 部署项目
echo "📦 正在部署项目..."
npx vercel --prod --yes

echo "✅ 部署完成！"
echo "📖 你的图书馆借阅系统已部署成功！"
echo "🔗 访问链接将在上面的输出中显示"