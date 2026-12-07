# Backend FastAPI V0.2 — kontrak nyata

**Scope:** server riset lokal yang menerima gambar dan memakai checkpoint Ultralytics V9.2; tidak ada retraining saat request. Entry point `app/main.py`, konfigurasi `app/core/config.py`, routes `app/api/routes/prediction.py`, service `app/services/inference.py`, schemas `app/schemas/prediction.py`.

## Endpoint
| Method/path | Parameter | Output/perilaku |
|---|---|---|
| GET `/health` | tidak ada | `status`, `checkpoint_available` berdasarkan path exists, `model`, `api_version`, `inference_verified=false` (nilai statis) |
| GET `/api/v1/model` | tidak ada | `available`, basename checkpoint, provenance label, `verified_inference=false` (statis) |
| POST `/api/v1/predict` | multipart `file`, query `confidence=.25`, `imgsz=960` | JSON image dimensions setelah EXIF, model basename, class names, xyxy+score, count, inference_ms, warning |

Confidence backend 0.01–0.99; imgsz 320–1280; MIME `image/jpeg/png/webp`; bytes maksimum 12 MiB; decoded image maksimum 25 MP. 415 untuk MIME lain, 413 terlalu besar, 422 file/parameter invalid, 503 model unavailable/inference failure. `decode_image` memakai Pillow EXIF transpose dan RGB; `get_model()` lazy-load YOLO dengan lock, pemanggilan `.predict` diserialisasi in-process. Tidak ada kode penyimpanan upload di service.

**Model default aktual:** `models/v92/models/champion_best.pt` relatif root; env override `LITTERHOTSPOT_MODEL_PATH`. Bukan `models/best.pt` seperti README lama. Bobot tidak di Git. Jangan buka `.pt` tidak terpercaya karena risiko deserialisasi.

## Setup & test — terminal PowerShell
```powershell
Set-Location 'D:\porto\100 day\day 50'
py -3.11 -m venv backend\.venv
& .\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Push-Location backend
& .\.venv\Scripts\python.exe -m pytest tests -q
& .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
`tests/test_api.py` mencakup health, model presence, MIME, malformed image, confidence, dan **API contract dengan mock model**. `tests/test_health.py` mengecek health dan MIME. Itu bukan bukti akurasi model. Inference real memerlukan `.pt` V9.2 yang telah diverifikasi. API docs `http://127.0.0.1:8000/docs`.

## Security/status
CORS hanya dua origin Vite lokal, tidak ada login, TLS, rate limit, concurrency benchmark atau hardening publik. Jangan expose ke Internet. Review [API diagram/response](../docs/id/architecture.md), [runbook](../docs/id/deployment.md), [model card](../docs/id/model_card.md), [troubleshooting](../docs/id/troubleshooting.md) dan aturan [AGENTS.md](AGENTS.md).
