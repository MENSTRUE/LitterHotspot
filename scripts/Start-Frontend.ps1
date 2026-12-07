$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath (Join-Path $project 'frontend')
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'Node.js/npm not installed' }
& npm install
if ($LASTEXITCODE -ne 0) { throw 'npm install failed' }
& npm run build
if ($LASTEXITCODE -ne 0) { throw 'Frontend build failed' }
Write-Host 'Frontend: http://127.0.0.1:5173' -ForegroundColor Green
& npm run dev
