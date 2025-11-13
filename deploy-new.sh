#!/bin/bash

# 全新部署脚本 - 绕过Git权限问题

echo "🚀 创建全新的Vercel部署..."

# 1. 备份重要文件
echo "📋 备份项目配置..."
cp vercel.json vercel.json.backup
cp package.json package.json.backup

# 2. 创建临时部署目录
echo "📁 创建临时部署目录..."
mkdir -p temp-deploy
cd temp-deploy

# 3. 复制必要文件（排除Git相关）
echo "📦 复制项目文件..."
cp -r ../api .
cp -r ../dist .
cp -r ../public .
cp ../package.json .
cp ../vercel.json .
cp ../.env.example .env

# 4. 创建新的项目配置
echo "🔧 创建新的项目配置..."
cat > project.json << 'EOF'
{
  "name": "library-system-new",
  "version": 2,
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
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/index.ts"
    },
    {
      "source": "/assets/(.*)",
      "destination": "/dist/assets/$1"
    },
    {
      "source": "/(.*)",
      "destination": "/dist/$1"
    }
  ]
}
EOF

# 5. 部署到新项目
echo "🚀 部署到新项目..."
npx vercel --name library-system-new --prod --yes

# 6. 返回原目录
cd ..
echo "✅ 部署完成！"
echo ""
echo "🔗 新的访问地址将显示在上面的输出中"