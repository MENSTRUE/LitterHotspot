# Frontend React/Vite V0.2 — Detection Studio

**Implemented:** `frontend/src/pages/App.jsx` menyediakan click/drag-drop JPEG/PNG/WebP hingga 12 MiB, preview object URL, pengaturan confidence 0.05–0.95, resolusi 640/960/1280, kontrol overlay bounding box/warna, status API dan model, loading/error/cancel, tabel detection, mean confidence, hasil model latency, ekspor JSON dan PNG. Navigasi sidebar adalah anchor sections (`#workspace`, `#results`, `#method`), **bukan** routing multi-page.

## Arsitektur UI
- `src/main.jsx`: React entry point.
- `src/pages/App.jsx`: state upload, settings, result, errors, health checks, export Blob/PNG Canvas.
- `src/components/DetectionCanvas.jsx`: gambar dan bbox pada canvas dengan koordinat asli setelah orientasi; label kelas+score.
- `src/services/api.js`: GET `/health`, `/api/v1/model`, POST multipart `/api/v1/predict` (API base `VITE_API_URL`, default `http://127.0.0.1:8000`).
- `src/styles/main.css`: tema dashboard gelap. `vite.config.js`: dev server `127.0.0.1:5173`.

## Setup (PowerShell)
```powershell
Set-Location 'D:\porto\100 day\day 50\frontend'
npm ci
npm run build
npm run dev
```
Start the backend separately at 127.0.0.1:8000. `npm ci` uses the committed `package-lock.json` and is preferable for fresh-machine reproducibility. `.env` example exists; do not commit actual `.env`. If Windows npm EPERM/SIGINT occurs, stop other Node processes before retrying. Do not delete `node_modules` indiscriminately.

## Implemented vs verified
The user demonstrated one working inference with 7 detections/70.8% mean confidence/2675 ms in a screenshot. This is a one-image smoke test, **not** a test suite or dataset-level accuracy. UI export JSON/PNG functions are present in code but not independently validated across browsers or operating systems. API has no auth, so do not deploy publicly without backend protection. [Arsitektur](../docs/id/architecture.md) · [Deployment](../docs/id/deployment.md) · [Troubleshooting](../docs/id/troubleshooting.md).
