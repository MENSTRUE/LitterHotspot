# LitterHotspot V0.2 — aplikasi interaktif

## Status implementasi
Fondasi frontend React/Vite dan backend FastAPI telah ditulis. Validasi pada perangkat pengguna dan pengujian inferensi dengan checkpoint V9.2 asli harus dilakukan secara lokal. UI tidak menghasilkan prediksi dummy.

## Fitur
Upload klik/drag-drop JPG/PNG/WebP (maksimal 12 MB), preview, inference confidence 0.05–0.95, resolusi 640/960/1280, bounding box overlay, toggle bounding box, warna box, daftar deteksi, latency inferensi, ekspor JSON dan PNG, loading/error state, indikator API/model.

## Cara menjalankan
Dari `backend/`: buat `.venv`, pasang `requirements.txt`, lalu `python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`.
Dari `frontend/`: `npm install`, lalu `npm run dev`. Buka `http://127.0.0.1:5173`.

## Model
Default `models/v92/models/champion_best.pt`. Dapat diubah dengan variabel lingkungan `LITTERHOTSPOT_MODEL_PATH`. Pastikan checkpoint berasal dari artefak eksperimen V9.2 yang telah diverifikasi. Jangan menilai model hanya dari tampilan bounding box.

## API
`GET /health`, `GET /api/v1/model`, `POST /api/v1/predict?confidence=0.25&imgsz=960` (multipart `file`). Koordinat `xyxy` berada dalam piksel setelah EXIF orientation normalization.

## Keterbatasan
Hasil validasi mAP50–95 sekitar 34,44% bukan hasil held-out test. Aplikasi belum diaudit untuk deployment publik, otentikasi, rate limiting, GPU server, load testing, atau keamanan production. Pengujian unit mock API bukan bukti akurasi model.
