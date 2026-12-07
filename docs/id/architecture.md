# Arsitektur sistem, data-flow dan kontrak API

```mermaid
flowchart TB
  F[React/Vite Detection Studio] -->|GET /health GET /api/v1/model| B[FastAPI]
  F -->|POST multipart file + confidence + imgsz| R[Prediction route]
  R --> C[Upload/MIME/size validation]
  C --> D[Pillow decode + EXIF transpose + RGB]
  D --> Y[Ultralytics YOLO local V9.2 .pt]
  Y --> J[JSON count + xyxy + score + latency]
  J --> F
  F --> E[Annotated Canvas / JSON + PNG export]
```

## Kode sebagai sumber fakta
- `backend/app/main.py`: FastAPI 0.2, CORS allowlist `localhost:5173` dan `127.0.0.1:5173`, GET `/health`.
- `backend/app/core/config.py`: lokasi checkpoint default dan batas 12 MiB, 25 MP, format `JPEG/PNG/WEBP`.
- `backend/app/api/routes/prediction.py`: GET `/api/v1/model`, POST `/api/v1/predict` dengan multipart `file`, query `confidence` (0.01–0.99; default 0.25), `imgsz` (320–1280; default 960).
- `backend/app/services/inference.py`: lazy load YOLO, lock loading/inference in-process, PIL EXIF, result boxes dan waktu `perf_counter`. Tidak menulis upload ke disk.
- `backend/app/schemas/prediction.py`: tipe pydantic yang tersedia; route saat audit tidak memakai `response_model` secara eksplisit.
- `frontend/src/pages/App.jsx`: interaksi file, drag-drop, status, canvas overlay, confidence/color, tabel hasil dan ekspor.
- `frontend/src/components/DetectionCanvas.jsx`: menggambar bounding box pada canvas piksel image; `frontend/src/services/api.js`: fetch ke `VITE_API_URL` atau `http://127.0.0.1:8000`.

## Kontrak JSON
```json
{
  "image": {"width": 2448, "height": 3264},
  "model": "champion_best.pt",
  "model_class_names": {"0": "litter"},
  "confidence_threshold": 0.25,
  "inference_ms": 0,
  "detections": [],
  "count": 0,
  "warning": "Prototype riset"
}
```
**Payload di atas adalah contoh bentuk skema, BUKAN hasil inferensi.** `inference_ms` dan `detections` aktual hanya boleh berasal dari API. HTTP: 415 MIME tidak didukung, 413 terlalu besar, 422 payload/parameter tidak valid, 503 checkpoint/inference gagal. `/health` `checkpoint_available=true` menandakan file ada, **bukan** checkpoint sudah dimuat.

## Batas produksi
Frontend melakukan fetch HTTP lokal; tidak ada login, database, maps/GPS, upload persistence, access control, job queue, telemetry atau concurrent benchmark antar instance. Penyimpanan screenshot/ekspor dilakukan melalui browser pengguna, bukan server. [Deployment](deployment.md) · [Risiko](limitations.md).
