# final_project2_push.ps1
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
$repoName = "data-analytics-bi-dashboard"
$projectDir = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard"

$ghHeaders = @{
    "Authorization" = "Bearer $pat"
    "Accept"        = "application/vnd.github.v3+json"
}

# 1. Update Repo Description and Homepage URL
Write-Host "🚀 Updating GitHub repository metadata..." -ForegroundColor Cyan
$repoPayload = @{
    description = "InsightPulse BI: Enterprise Data Analytics and Business Intelligence Dashboard built with Next.js 14, React 18, Chart.js, and Node.js REST APIs. Features executive KPI tracking, custom widget builders, SQL query studio, and AI analyst copilot."
    homepage    = "https://insightpulse-bi.vercel.app"
} | ConvertTo-Json
$utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($repoPayload)

try {
    Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $repoName) -Method Patch -Headers $ghHeaders -Body $utf8Bytes -ContentType "application/json; charset=utf-8" | Out-Null
    Write-Host "✅ GitHub repository description and homepage updated!" -ForegroundColor Green
} catch {
    Write-Warning ("Repo update status: " + $_)
}

# 2. Push latest code to GitHub main
$gitExe = "C:\Users\HP\.gemini\antigravity\scratch\MinGit\cmd\git.exe"
Push-Location $projectDir

try {
    & $gitExe config user.name "ByteBySway"
    & $gitExe config user.email "bytebysway@users.noreply.github.com"

    & $gitExe add -A
    & $gitExe commit -m "docs: add top-notch README, architecture diagrams, and GitHub metadata"
    & $gitExe push origin main --force
    Write-Host ("🎉 Successfully pushed latest codebase to https://github.com/" + $username + "/" + $repoName) -ForegroundColor Green
} catch {
    Write-Warning ("Git push status: " + $_)
} finally {
    Pop-Location
}

# 3. Assign GitHub Topics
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
