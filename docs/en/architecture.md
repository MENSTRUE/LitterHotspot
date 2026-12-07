# Actual architecture and API contract

```mermaid
flowchart LR
 F[React/Vite browser] -->|GET health/model| B[FastAPI]
 F -->|POST multipart file + conf + imgsz| R[Prediction route]
 R --> V[MIME/byte/pixel validation]
 V --> D[Pillow EXIF transpose / RGB]
 D --> Y[Ultralytics YOLO local V9.2 .pt]
 Y --> J[JSON boxes scores latency]
 J --> F
 F --> E[Canvas overlay / JSON PNG download]
```

**Entry points:** `backend/app/main.py` (FastAPI version 0.2, local-only CORS), `backend/app/core/config.py` (12 MiB, 25 MP, model default), `backend/app/api/routes/prediction.py` (GET `/api/v1/model` and POST `/api/v1/predict`), `backend/app/services/inference.py` (lazy-loading real model, in-process inference lock, Pillow EXIF normalization), `backend/app/schemas/prediction.py` (Pydantic models not explicitly applied as route response_model). Frontend: `frontend/src/pages/App.jsx` holds interactive state and JSON/PNG export; `DetectionCanvas.jsx` draws boxes on the actual oriented image; `frontend/src/services/api.js` talks to `VITE_API_URL` or default localhost port 8000.

**Response shape illustration, not a fabricated inference result:**
```json
{"image":{"width":2448,"height":3264},"model":"champion_best.pt","model_class_names":{"0":"litter"},"confidence_threshold":0.25,"inference_ms":0,"detections":[],"count":0,"warning":"Research prototype"}
```
Actual `inference_ms` and detection arrays come only from runtime execution. Request: multipart form `file`, confidence 0.01–0.99 (default .25), imgsz 320–1280 (default 960). HTTP error statuses: 415 for unsupported MIME, 413 oversize, 422 invalid image/parameters, 503 model unavailable/inference failure. `GET /health` `checkpoint_available=true` is **file existence, not loaded model readiness**.

No persistent server-side storage of uploads, database, login, GIS map, production authentication, TLS or rate limiting is implemented. [Deployment](deployment.md) · [Limitations](limitations.md).
