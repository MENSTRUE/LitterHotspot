# Local deployment, setup and operational security

**Supported mode:** local Windows development research prototype, not publicly deployed infrastructure. Requirements: Git, Python 3.11, Node.js/npm compatible with committed lockfile, V9.2 trusted checkpoint in `models/v92/models/champion_best.pt` and initial network access for packages. CPU inference may be slower than GPU.

**PowerShell terminal 1 (API):**
```powershell
cd 'D:\porto\100 day\day 50'
py -3.11 -m venv backend\.venv
& .\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Push-Location backend
& .\.venv\Scripts\python.exe -m pytest tests -q
& .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
**Terminal 2 (web):**
```powershell
cd 'D:\porto\100 day\day 50\frontend'
npm ci
npm run build
npm run dev
```
Open `http://127.0.0.1:5173/` for UI, `http://127.0.0.1:8000/docs` for OpenAPI. For another clone path, use its own root instead. The existing `scripts/Start-Backend.ps1` and `Start-Frontend.ps1` reinstall dependencies on each invocation; manual commands above separate setup from serving.

**Environment:** `LITTERHOTSPOT_MODEL_PATH` for backend model override; frontend `VITE_API_URL` default `http://127.0.0.1:8000`. Do not commit real `.env`. Backend restricts upload formats JPEG/PNG/WebP, 12 MiB file, 25 MP decoded pixels, threshold 0.01–0.99 and imgsz 320–1280. Local CORS allowlist is not an authentication system. Do not expose Uvicorn `--reload` or unauthenticated inference to public networks.

**Check endpoints:** `Invoke-RestMethod http://127.0.0.1:8000/health`; `Invoke-RestMethod http://127.0.0.1:8000/api/v1/model`; then from repo root `curl.exe -f -X POST -F 'file=@assets/examples/day50_taco_real_sample.jpg' 'http://127.0.0.1:8000/api/v1/predict?confidence=0.25&imgsz=960'`. A successful response is a smoke test, not calibrated accuracy. [Troubleshooting](troubleshooting.md) · [Architecture](architecture.md).
