$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath (Join-Path $project 'backend')
if (-not (Test-Path '.venv\Scripts\python.exe')) {
    & py -3.11 -m venv .venv
    if ($LASTEXITCODE -ne 0) { throw 'Python venv creation failed' }
}
& '.\.venv\Scripts\python.exe' -m pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) { throw 'pip install failed' }
& '.\.venv\Scripts\python.exe' -m pytest tests -q
if ($LASTEXITCODE -ne 0) { throw 'Backend tests failed' }
Write-Host 'Serving API: http://127.0.0.1:8000/docs' -ForegroundColor Green
& '.\.venv\Scripts\python.exe' -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
