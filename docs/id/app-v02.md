# LitterHotspot V0.2 — status aplikasi lokal terkini

**Implementasi kode:** React/Vite UI, FastAPI API, YOLO V9.2 lazy loading, validasi input JPEG/PNG/WebP 12 MiB/25 MP, preview EXIF-normalized, confidence, resolusi, overlay box, tabel hasil, JSON/PNG download, loading/error state. [Arsitektur dan API contract](architecture.md).

**Bukti manual:** sesi pengguna menunjukkan 7 kotak deteksi `litter` pada 1 foto TACO lokal, mean confidence 70,8%, inference_ms 2675; bukan validation/test mAP, kalibrasi confidence, atau speed benchmark. **Belum terverifikasi:** ekspor JSON/PNG lintas browser, pengujian fresh OS, beban multi-user, production security, deployment publik, ONNX parity.

**Start:** `& '.\scripts\Start-Backend.ps1'` dan `& '.\scripts\Start-Frontend.ps1'` dijalankan di terminal PowerShell root yang terpisah. Akses `http://127.0.0.1:5173` dan `http://127.0.0.1:8000/docs`. Checkpoint default **`models/v92/models/champion_best.pt`**, bisa diubah dengan `LITTERHOTSPOT_MODEL_PATH`; `.pt` tidak di Git. [Setup rinci](deployment.md), [Recovery](recovery.md) dan [Limitations](limitations.md).
