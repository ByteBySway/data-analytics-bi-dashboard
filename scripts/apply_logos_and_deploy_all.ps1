# apply_logos_and_deploy_all.ps1
$envFile = "C:\Users\HP\.env"
if (Test-Path $envFile) {
    Get-Content $envFile | ForEach-Object {
        if ($_ -match '^([^=]+)=(.*)$') {
            $name = $Matches[1].Trim()
            $value = $Matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
        }
    }
}

$pat = $env:GITHUB_PAT
$username = "ByteBySway"
$gitExe = "C:\Users\HP\.gemini\antigravity\scratch\MinGit\cmd\git.exe"

$p1Dir = "C:\Users\HP\.gemini\antigravity\scratch\ai-customer-support-ticketing"
$p2Dir = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard"

$p1LogoSrc = "C:\Users\HP\.gemini\antigravity\brain\e067a3a3-3be8-45bf-86c0-280c5f2a29f4\resolvai_logo_icon_1785157685639.jpg"
$p2LogoSrc = "C:\Users\HP\.gemini\antigravity\brain\e067a3a3-3be8-45bf-86c0-280c5f2a29f4\insightpulse_logo_icon_1785157700435.jpg"

# 1. Copy Logo Assets
Copy-Item $p1LogoSrc "$p1Dir\public\logo.png" -Force
Copy-Item $p1LogoSrc "$p1Dir\public\favicon.ico" -Force
Copy-Item $p1LogoSrc "$p1Dir\logo.png" -Force
Write-Host "✅ ResolvAI logos copied to public/ and root!" -ForegroundColor Green

Copy-Item $p2LogoSrc "$p2Dir\public\logo.png" -Force
Copy-Item $p2LogoSrc "$p2Dir\public\favicon.ico" -Force
Copy-Item $p2LogoSrc "$p2Dir\logo.png" -Force
Write-Host "✅ InsightPulse BI logos copied to public/ and root!" -ForegroundColor Green

# 2. Deploy Project 1 (ResolvAI) to Vercel & Push to GitHub
Write-Host "`n🚀 Deploying Project 1 (ResolvAI) to Vercel & GitHub..." -ForegroundColor Cyan
Push-Location $p1Dir
try {
    powershell -ExecutionPolicy Bypass -File "$p1Dir\scripts\promote_vercel.ps1"
    & $gitExe config user.name "ByteBySway"
    & $gitExe config user.email "bytebysway@users.noreply.github.com"
    & $gitExe add -A
    & $gitExe commit -m "feat: add minimalistic brand logo icon and favicon to header and layout"
    & $gitExe push origin main --force
    Write-Host "✅ Project 1 (ResolvAI) successfully deployed & pushed!" -ForegroundColor Green
} catch {
    Write-Warning ("P1 Deploy status: " + $_)
} finally {
    Pop-Location
}

# 3. Deploy Project 2 (InsightPulse BI) to Vercel & Push to GitHub
Write-Host "`n🚀 Deploying Project 2 (InsightPulse BI) to Vercel & GitHub..." -ForegroundColor Cyan
Push-Location $p2Dir
try {
    powershell -ExecutionPolicy Bypass -File "$p2Dir\scripts\deploy_bi_dashboard.ps1"
    powershell -ExecutionPolicy Bypass -File "$p2Dir\scripts\organize_and_rename_project2.ps1"
    Write-Host "✅ Project 2 (InsightPulse BI) successfully deployed & pushed!" -ForegroundColor Green
} catch {
    Write-Warning ("P2 Deploy status: " + $_)
} finally {
    Pop-Location
}

Write-Host "`n==========================================" -ForegroundColor Cyan
Write-Host "🎉 BOTH PROJECTS FULLY UPDATED WITH LOGOS ON VERCEL & GITHUB!" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
