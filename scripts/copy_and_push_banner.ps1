# copy_and_push_banner.ps1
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

# 1. Copy Banner Image
$src = "C:\Users\HP\.gemini\antigravity\brain\e067a3a3-3be8-45bf-86c0-280c5f2a29f4\insightpulse_bi_minimal_banner_1785157103761.jpg"
$destRoot = "$projectDir\banner.jpg"
$destPublic = "$projectDir\public\banner.jpg"

if (-not (Test-Path "$projectDir\public")) {
    New-Item -ItemType Directory -Force -Path "$projectDir\public" | Out-Null
}

Copy-Item $src $destRoot -Force
Copy-Item $src $destPublic -Force
Write-Host "✅ Copied new minimalistic hero banner image!" -ForegroundColor Green

# 2. Update Repo Details (Description, Homepage URL)
$ghHeaders = @{
    "Authorization" = "Bearer $pat"
    "Accept"        = "application/vnd.github.v3+json"
}

$topDescription = "InsightPulse BI: Enterprise Data Analytics and Business Intelligence Dashboard built with Next.js 14, React 18, Chart.js, and Node.js REST APIs. Features executive KPI tracking, custom widget builders, SQL query studio, and AI analyst copilot."

$updateObj = @{
    description = $topDescription
    homepage    = "https://insightpulse-bi.vercel.app"
    has_issues  = $true
    has_projects = $true
    has_wiki    = $true
}

$jsonStr = $updateObj | ConvertTo-Json
$utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonStr)

try {
    Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $repoName) -Method Patch -Headers $ghHeaders -Body $utf8Bytes -ContentType "application/json; charset=utf-8" | Out-Null
    Write-Host "✅ GitHub repository description and homepage updated!" -ForegroundColor Green
} catch {
    Write-Warning ("Repo update status: " + $_)
}

# 3. Push Code to GitHub
$gitExe = "C:\Users\HP\.gemini\antigravity\scratch\MinGit\cmd\git.exe"

Push-Location $projectDir

try {
    & $gitExe config user.name "ByteBySway"
    & $gitExe config user.email "bytebysway@users.noreply.github.com"

    & $gitExe add -A
    & $gitExe commit -m "docs: add top-notch minimalistic hero banner, README, and GitHub metadata"
    $remoteUrl = "https://" + $username + ":" + $pat + "@github.com/" + $username + "/" + $repoName + ".git"
    & $gitExe remote set-url origin $remoteUrl
    & $gitExe push origin main --force
    Write-Host ("🎉 Successfully pushed latest banner and README to https://github.com/" + $username + "/" + $repoName) -ForegroundColor Green
} catch {
    Write-Warning ("Git operations status: " + $_)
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
    Invoke-RestMethod -Uri ("https://api.github.com/repos/" + $username + "/" + $repoName + "/topics") -Method Put -Headers $ghHeaders -Body $topicsBytes -ContentType "application/json; charset=utf-8" | Out-Null
    Write-Host "✅ Successfully set GitHub repository topics/tags!" -ForegroundColor Green
} catch {
    Write-Warning ("Failed to set topics: " + $_)
}
