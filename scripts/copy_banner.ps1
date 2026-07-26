# copy_banner.ps1
$src = "C:\Users\HP\.gemini\antigravity\brain\e067a3a3-3be8-45bf-86c0-280c5f2a29f4\insightpulse_bi_banner_1785087591468.jpg"
$destRoot = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard\banner.jpg"
$destPublic = "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard\public\banner.jpg"

if (-not (Test-Path "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard\public")) {
    New-Item -ItemType Directory -Force -Path "C:\Users\HP\.gemini\antigravity\scratch\data-analytics-bi-dashboard\public" | Out-Null
}

Copy-Item $src $destRoot -Force
Copy-Item $src $destPublic -Force
Write-Host "✅ Copied banner image to Project 2 directory!" -ForegroundColor Green
