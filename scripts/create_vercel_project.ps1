# create_vercel_project.ps1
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
$vHeaders = @{
    "Authorization" = "Bearer $vercelToken"
    "Content-Type"  = "application/json"
}

# Create Project on Vercel
$projBody = @{
    name      = "data-analytics-bi-dashboard"
    framework = "nextjs"
} | ConvertTo-Json

try {
    $res = Invoke-RestMethod -Uri "https://api.vercel.com/v9/projects" -Method Post -Headers $vHeaders -Body $projBody
    Write-Host ("✅ Created Vercel project: " + $res.name) -ForegroundColor Green
} catch {
    Write-Host "Vercel project already exists or ready." -ForegroundColor Yellow
}
