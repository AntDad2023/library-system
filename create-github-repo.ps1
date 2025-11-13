# GitHub仓库创建和推送脚本
# 适用于Windows PowerShell

Write-Host "🚀 开始创建GitHub仓库..." -ForegroundColor Green

# 1. 检查git状态
Write-Host "📋 检查Git状态..." -ForegroundColor Yellow
git status

# 2. 确保所有文件已添加
Write-Host "📦 添加所有文件到Git..." -ForegroundColor Yellow
git add .
git commit -m "Complete library borrowing system with admin features and deployment fixes" -ErrorAction SilentlyContinue

# 3. 创建新的GitHub仓库（通过GitHub API）
Write-Host "🏗️  创建GitHub仓库..." -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  请手动完成以下步骤：" -ForegroundColor Red
Write-Host ""
Write-Host "1. 访问 https://github.com/new" -ForegroundColor Cyan
Write-Host "2. 登录账户：3912534@qq.com" -ForegroundColor Cyan
Write-Host "3. 创建新仓库：" -ForegroundColor Cyan
Write-Host "   - Repository name: library-system" -ForegroundColor White
Write-Host "   - Description: 图书馆借阅系统 - 完整的图书管理解决方案" -ForegroundColor White
Write-Host "   - 选择 Public" -ForegroundColor White
Write-Host "   - 勾选 'Add a README file'" -ForegroundColor White
Write-Host "   - 点击 'Create repository'" -ForegroundColor White
Write-Host ""

# 4. 等待用户创建仓库
$repoCreated = Read-Host "完成后输入 'y' 继续，或输入仓库URL"

if ($repoCreated -eq 'y' -or $repoCreated -match "github.com") {
    if ($repoCreated -match "github.com") {
        $repoUrl = $repoCreated
    } else {
        $repoUrl = "https://github.com/3912534/library-system.git"
    }
    
    Write-Host "🔗 使用仓库地址：$repoUrl" -ForegroundColor Green
    
    # 5. 配置远程仓库
    Write-Host "⚙️  配置远程仓库..." -ForegroundColor Yellow
    git remote remove origin -ErrorAction SilentlyContinue
    git remote add origin $repoUrl
    
    # 6. 推送到GitHub
    Write-Host "📤 推送到GitHub..." -ForegroundColor Yellow
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ 推送成功！" -ForegroundColor Green
        Write-Host "🎉 GitHub仓库创建完成！" -ForegroundColor Green
        Write-Host ""
        Write-Host "下一步：连接Vercel进行自动部署" -ForegroundColor Cyan
        Write-Host "1. 访问 https://vercel.com" -ForegroundColor White
        Write-Host "2. 使用GitHub登录" -ForegroundColor White
        Write-Host "3. 导入 library-system 仓库" -ForegroundColor White
        Write-Host "4. 配置环境变量并部署" -ForegroundColor White
    } else {
        Write-Host "❌ 推送失败，请检查错误信息" -ForegroundColor Red
    }
} else {
    Write-Host "❌ 操作取消" -ForegroundColor Red
}

Write-Host ""
Write-Host "按任意键退出..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")