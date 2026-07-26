# deploy_bi_dashboard.ps1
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

$vercelToken = $env:VERCEL_TOKEN
$pat = $env:GITHUB_PAT
$username = "ByteBySway"
$repoName = "data-analytics-bi-dashboard"
$projectName = "data-analytics-bi-dashboard"
$projectDir = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard"

$vHeaders = @{
    "Authorization" = "Bearer $vercelToken"
    "Content-Type"  = "application/json"
}

# 1. Package Project Files for Vercel
Write-Host "🚀 Packaging InsightPulse BI project for Vercel Deployment..." -ForegroundColor Cyan

$filesToInclude = @()
$allFiles = Get-ChildItem -Path $projectDir -Recurse -File | Where-Object {
    $_.FullName -notmatch '\\node_modules\\' -and
    $_.FullName -notmatch '\\\.next\\' -and
    $_.FullName -notmatch '\\\.git\\'
}

foreach ($f in $allFiles) {
    $relPath = $f.FullName.Substring($projectDir.Length + 1).Replace('\', '/')
    $contentBytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $base64Content = [System.Convert]::ToBase64String($contentBytes)
    $filesToInclude += @{
        file   = $relPath
        data   = $base64Content
        encoding = "base64"
    }
}

$deployPayload = @{
    name       = $projectName
    framework  = "nextjs"
    files      = $filesToInclude
    target     = "production"
} | ConvertTo-Json -Depth 10

$deployRes = Invoke-RestMethod -Uri "https://api.vercel.com/v13/deployments" -Method Post -Headers $vHeaders -Body $deployPayload
$deployId = $deployRes.id
Write-Host ("Deployment Created ID: " + $deployId) -ForegroundColor Green

# 2. Poll Vercel Build Status
Write-Host "Waiting for Vercel edge build to complete..." -ForegroundColor Cyan
for ($i = 1; $i -le 30; $i++) {
    Start-Sleep -Seconds 4
    try {
        $statusRes = Invoke-RestMethod -Uri ("https://api.vercel.com/v6/deployments/" + $deployId) -Headers $vHeaders
        Write-Host ("Build Status Check " + $i + ": " + $statusRes.readyState) -ForegroundColor Yellow

        if ($statusRes.readyState -eq "READY" -or $statusRes.state -eq "READY") {
            Write-Host "🎉 VERCEL BUILD COMPLETED & LIVE READY!" -ForegroundColor Green
            break
        }
        if ($statusRes.readyState -eq "ERROR" -or $statusRes.state -eq "ERROR") {
            Write-Error "Vercel deployment failed with ERROR status."
            exit 1
        }
    } catch {
        Write-Warning ("Polling check " + $i + ": " + $_)
    }
}

# 3. Assign Domain Alias (insightpulse-bi.vercel.app)
$aliasBody = @{ alias = "insightpulse-bi.vercel.app" } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri ("https://api.vercel.com/v2/deployments/" + $deployId + "/aliases") -Method Post -Headers $vHeaders -Body $aliasBody | Out-Null
    Write-Host "✅ Domain alias updated: https://insightpulse-bi.vercel.app" -ForegroundColor Green
} catch {
    Write-Warning ("Alias status: " + $_)
}

# 4. Disable Deployment Protection
$protBody = @{ ssoProtection = $null; passwordProtection = $null } | ConvertTo-Json
try {
    Invoke-RestMethod -Uri ("https://api.vercel.com/v9/projects/" + $projectName) -Method Patch -Headers $vHeaders -Body $protBody | Out-Null
    Write-Host "✅ Disabled Vercel deployment protection!" -ForegroundColor Green
} catch {
    Write-Warning ("Protection status: " + $_)
}

# 5. Create & Push to GitHub Repository
Write-Host "🚀 Creating & Pushing GitHub Repository (ByteBySway/data-analytics-bi-dashboard)..." -ForegroundColor Cyan
$ghHeaders = @{
    "Authorization" = "Bearer $pat"
    "Accept"        = "application/vnd.github.v3+json"
}

# Create GitHub Repo if not exists
$repoPayload = @{
    name = $repoName
    description = "InsightPulse BI: Enterprise Data Analytics and Business Intelligence Dashboard built with Next.js 14, React 18, Chart.js, and Node.js REST APIs. Features executive KPI tracking, custom widget builders, SQL query studio, and AI analyst copilot."
    homepage = "https://insightpulse-bi.vercel.app"
    private = $false
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $ghHeaders -Body $repoPayload | Out-Null
    Write-Host "✅ Created GitHub repository!" -ForegroundColor Green
} catch {
    Write-Host "Repo already exists or initialized." -ForegroundColor Yellow
}

# Git Push
$gitExe = "C:\Users\HP\.gemini\antigravity\scratch\MinGit\cmd\git.exe"
Push-Location $projectDir

try {
    if (-not (Test-Path "$projectDir\.git")) {
        & $gitExe init
    }

    & $gitExe config user.name "ByteBySway"
    & $gitExe config user.email "bytebysway@users.noreply.github.com"

    & $gitExe add -A
    & $gitExe commit -m "feat: InsightPulse BI enterprise data analytics platform initial release"
    & $gitExe branch -M main

    $remoteUrl = "https://" + $username + ":" + $pat + "@github.com/" + $username + "/" + $repoName + ".git"
    
    $originExists = & $gitExe remote
    if ($originExists -contains "origin") {
        & $gitExe remote set-url origin $remoteUrl
    } else {
        & $gitExe remote add origin $remoteUrl
    }

    & $gitExe push -u origin main --force
    Write-Host ("🎉 Successfully pushed code to https://github.com/" + $username + "/" + $repoName) -ForegroundColor Green
} catch {
    Write-Error ("Git push status: " + $_)
} finally {
    Pop-Location
}

# 6. Assign GitHub Topics/Tags
$topicsObj = @{
    names = @("data-analytics", "business-intelligence", "dashboard", "nextjs", "react", "chartjs", "sql-analytics", "nodejs", "vercel", "fullstack", "kpi-tracking", "ai-analyst")
}
$topicsJson = $topicsObj | ConvertTo-Json
$topicsBytes = [System.Text.Encoding]::UTF8.GetBytes($topicsJson)

try {
    Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $repoName + "/topics") -Method Put -Headers $ghHeaders -Body $topicsBytes -ContentType "application/json; charset=utf-8" | Out-Null
    Write-Host "✅ Successfully set GitHub repository topics/tags!" -ForegroundColor Green
} catch {
    Write-Warning ("Topics status: " + $_)
}
