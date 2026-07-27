# organize_and_rename_project2.ps1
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
$oldRepoName = "data-analytics-bi-dashboard"
$newRepoName = "insightpulse-bi"
$projectDir = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard"

$ghHeaders = @{
    "Authorization" = "Bearer $pat"
    "Accept"        = "application/vnd.github.v3+json"
}

# 1. Rename GitHub Repository via API
Write-Host ("🚀 Renaming GitHub repository from " + $oldRepoName + " to " + $newRepoName + "...") -ForegroundColor Cyan

$renamePayload = @{
    name = $newRepoName
    description = "InsightPulse BI: Enterprise Data Analytics and Business Intelligence Dashboard built with Next.js 14, React 18, Chart.js, and Node.js REST APIs. Features executive KPI tracking, custom widget builders, SQL query studio, and AI analyst copilot."
    homepage = "https://insightpulse-bi.vercel.app"
} | ConvertTo-Json

$utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($renamePayload)

try {
    $res = Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $oldRepoName) -Method Patch -Headers $ghHeaders -Body $utf8Bytes -ContentType "application/json; charset=utf-8"
    Write-Host ("✅ Successfully renamed GitHub repository to: https://github.com/" + $username + "/" + $newRepoName) -ForegroundColor Green
} catch {
    Write-Warning ("Rename status: " + $_)
}

# 2. Update .gitignore
$gitignoreContent = @"
node_modules/
.next/
.env*
*.log
".gitignore"
"@
Set-Content "$projectDir\.gitignore" $gitignoreContent -Force

# 3. Update Git Remote URL and Push Clean Commit
$gitExe = "C:\Users\HP\.gemini\antigravity\scratch\MinGit\cmd\git.exe"
Push-Location $projectDir

try {
    & $gitExe config user.name "ByteBySway"
    & $gitExe config user.email "bytebysway@users.noreply.github.com"

    $newRemoteUrl = "https://" + $username + ":" + $pat + "@github.com/" + $username + "/" + $newRepoName + ".git"
    & $gitExe remote set-url origin $newRemoteUrl

    Write-Host "Staging clean organized files..." -ForegroundColor Cyan
    & $gitExe add -A

    Write-Host "Creating clean commit..." -ForegroundColor Cyan
    & $gitExe commit -m "feat: organize project architecture into clean scripts folder and rename repo to insightpulse-bi"

    & $gitExe branch -M main

    Write-Host "Pushing clean commit to GitHub..." -ForegroundColor Cyan
    & $gitExe push -u origin main --force
    Write-Host ("🎉 Successfully pushed cleanly organized codebase to https://github.com/" + $username + "/" + $newRepoName) -ForegroundColor Green
} catch {
    Write-Warning ("Git push status: " + $_)
} finally {
    Pop-Location
}

# 4. Assign GitHub Topics
$topicsObj = @{
    names = @("insightpulse-bi", "data-analytics", "business-intelligence", "dashboard", "nextjs", "react", "chartjs", "sql-analytics", "nodejs", "vercel", "fullstack", "kpi-tracking", "ai-analyst")
}
$topicsJson = $topicsObj | ConvertTo-Json
$topicsBytes = [System.Text.Encoding]::UTF8.GetBytes($topicsJson)

try {
    Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $newRepoName + "/topics") -Method Put -Headers $ghHeaders -Body $topicsBytes -ContentType "application/json; charset=utf-8" | Out-Null
    Write-Host "✅ Successfully set GitHub repository topics/tags!" -ForegroundColor Green
} catch {
    Write-Warning ("Topics status: " + $_)
}
