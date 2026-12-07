# LitterHotspot — Day 50 / 100 Days of Projects

**Deteksi sampah satu kelas dengan YOLO, TACO, dan aplikasi inspeksi gambar lokal.**  
**Bahasa utama:** Indonesia · [English documentation](docs/en/README.md) · [Dokumentasi Indonesia](docs/id/README.md) · [Audit & batas bukti](docs/id/evaluation.md)

> **Status: prototipe riset yang telah didemonstrasikan secara lokal, bukan layanan monitoring hotspot/GPS atau sistem produksi.** `mAP50–95 = 34,4401%` adalah **validasi** V9.2 pada 225 gambar, **bukan held-out test**. Jangan menyamakan confidence prediksi dengan akurasi.

## Ringkasan eksekutif
Sampah tersebar di lingkungan alami dan perkotaan, dan sulit diinventarisasi secara manual. LitterHotspot mengembangkan *object detector* `litter` dari [TACO](https://github.com/pedropro/TACO), mengaudit geometri anotasi yang terkena EXIF orientation, mempertahankan split penelitian, melatih/membandingkan baseline V8.2 dan fine-tuning V9.2, lalu memasang checkpoint V9.2 pada FastAPI + React/Vite untuk inferensi gambar lokal. Fitur GIS hotspot belum didukung oleh data GPS/timestamp lapangan nyata.

**Pengguna sasaran:** peneliti computer vision, pengembang aplikasi monitoring sampah, dan reviewer portofolio ML. **Bukan** alat ukur volume/berat sampah, penentu lokasi kejadian, penghitung individu yang pasti benar, atau layanan siap produksi.

## Before → Now → Next
| Fase | Bukti dan keadaan |
|---|---|
| **Before** | Dataset TACO dan rencana analisis hotspot/GPS; registri lokal menyatakan GPS nyata belum terverifikasi. V8.1 mengalami mismatch orientasi COCO/JPEG. |
| **Now** | Notebook V8.2/V9.2 di Git; dua grafik audit per versi di `assets/plots/`; API V0.2 dan UI sudah didemonstrasikan memakai checkpoint V9.2 lokal. |
| **Next** | Audit model/dataset SHA-256 serta lisensi per gambar; final evaluation yang independen bila tersedia; pengujian E2E terotomasi; dokumentasi backup kedua; pemetaan GPS nyata sebelum fitur hotspot. |

## Status fitur
| Komponen | Status | Batas bukti |
|---|---|---|
| Audit sumber COCO, EXIF, bbox dan frozen split | **Tercatat di notebook V9.2** | Re-eksekusi bersih belum dilakukan dalam audit dokumentasi ini |
| Training/fine-tuning V9.2, ranking validation | **Tercatat pada output Kaggle notebook** | Angka di bawah adalah validation-only |
| Inferensi checkpoint V9.2 lewat FastAPI | **Ditunjukkan oleh screenshot sesi lokal** | Satu foto, belum uji regresi/lintas mesin |
| Upload/drag-drop, overlay, tabel deteksi, JSON/PNG export | **Terimplementasi dalam kode** | Ekspor dan semua edge cases belum diuji secara formal |
| Auth, monitoring GPS, pemetaan hotspot, deployment publik | **Belum diimplementasikan / belum terverifikasi** | Registri masih berisi CSV survei sintetis sebagai demo, bukan observasi riil |

## Arsitektur aktual
```mermaid
flowchart LR
    U[Browser React / Vite :5173] -->|HTTP multipart image| A[FastAPI :8000]
    A --> V[Validate MIME, bytes, decoded image, EXIF]
    V --> Y[Ultralytics YOLO V9.2 .pt lokal]
    Y -->|boxes xyxy + score + class + latency| A
    A --> U
    K[(Kaggle TACO / notebook V8.2 V9.2)] -.->|checkpoint unduhan manual| Y
```
Backend tidak menyimpan unggahan secara persisten menurut implementasi yang diaudit. Frontend dapat mengekspor output pada perangkat klien.

## Dataset, anotasi dan metode
- **Sumber asli:** [TACO — pedropro/TACO](https://github.com/pedropro/TACO); [rilis arsip versi v0.2 di Zenodo](https://zenodo.org/records/3354286); [snapshot kerja Kaggle milik proyek](https://www.kaggle.com/datasets/loliwibu/litterhotspot-dataset) (**ketersediaan dan version ID belum diverifikasi**).
- Output audit notebook V9.2: **1.500 foto; 4.784 anotasi; 60 kategori sumber**, dijadikan satu kelas target `0: litter`. Ada 2 grup collision ID anotasi (2 tambahan baris) yang tidak dibuang otomatis.
- Geometri: 560 mismatch dimensi mentah; setelah `ImageOps.exif_transpose`, 0 mismatch; **575** foto EXIF orientation selain 1 dalam V9.2; 4.777 bbox valid + 7 minor-clipped, 0 unresolved.
- **Split frozen:** train **1.050**, val **225**, test **225** gambar (seed `42`; pembagian dikunci berdasarkan hash pada notebook). Validasi memiliki 786 instance pada evaluasi yang ditampilkan.
- Foto TACO berpotensi memiliki hak penggunaan **per gambar** yang berbeda. Kode toolkit upstream menggunakan MIT; itu **bukan** otomatis lisensi seluruh foto. Dataset/label perlu pemeriksaan metadata masing-masing sebelum redistribusi.

[Lihat sumber asli, struktur penyimpanan, pemeriksaan lisensi dan pemulihan data](docs/id/dataset_provenance.md).

## Eksperimen dan hasil
| Checkpoint | Evaluasi | Validation mAP50–95 | Keterangan |
|---|---|---:|---|
| V8.2 baseline | val @960 | **0,331222** | Checkpoint V8.2 dievaluasi ulang dalam notebook V9.2 |
| V9.2 A | val @960 | **0,344401** | **Champion** berdasar validation; AdamW LR konservatif |
| V9.2 B | val @960 | **0,339883** | Dilatih @1280, dibandingkan kembali @960 |

Log notebook mencatat mAP50 champion ≈ **0,490685**, recall ≈ **0,447837**. Nilai V8.2 @1280 (**0,342948**) adalah diagnostik resolusi berbeda, **bukan ranking resmi**. V10 SAHI belum punya benchmark lengkap yang terverifikasi. **Final held-out result untuk V9.2 belum tersedia.** Informasi V6/V7 di notebook menunjukkan test pernah diekspos sebelumnya, sehingga tidak boleh otomatis dipasarkan sebagai test buta baru. [Eksperimen](docs/id/experiments.md) · [Evaluasi](docs/id/evaluation.md).

## Bukti visual asli
**Audit ukuran objek pada V9.2** — distribusi objek pada data sumber; tidak menunjukkan performa model.

![Audit ukuran objek V9.2](assets/plots/day50_v92_object_sizes_3e42a38e6973.png)

**Audit bounding box** — anotasi dan geometri setelah pemeriksaan; bukan screenshot deployment.

![Audit visual bounding box V9.2](assets/plots/day50_v92_visual_bbox_audit_ae7590e49fde.png)

**Tangkapan layar aplikasi lokal** — bukti UI dan satu inferensi dari sesi pengembangan, bukan evaluasi statistik.

![LitterHotspot screenshot lokal pertama](assets/screenshots/Screenshot%202026-12-07%20135530.png)

![LitterHotspot screenshot lokal kedua](assets/screenshots/Screenshot%202026-12-07%20135541.png)

Daftar provenance dan checksum grafik: [`reports/asset_catalog.csv`](reports/asset_catalog.csv). Contoh gambar `assets/examples/day50_taco_real_sample.jpg` memiliki hash tercatat pada `assets/examples/day50_taco_sample_manifest.json`; **hak publikasi foto per gambar perlu diperiksa**.

## Model dan kontrak inferensi
- **Default model lokal backend:** `models/v92/models/champion_best.pt` (**tidak ada dalam Git**, di-ignore sebagai binary). Environment override: `LITTERHOTSPOT_MODEL_PATH`.
- **Asal checkpoint:** notebook [Kaggle LitterHotspot](https://www.kaggle.com/code/loliwibu/litterhotspot), output `Day50_LitterHotspot_V92_Research_Artifacts.zip`. Link file checkpoint individual/publik **belum diverifikasi**. Jangan menggantinya dengan file bernama sama dari sumber lain.
- Output PyTorch: bounding boxes dengan koordinat `[x1,y1,x2,y2]` piksel pada gambar yang dinormalisasi orientasinya, skor confidence, ID/nama kelas, dan latency pemanggilan model.
- `.onnx` diekspor pada notebook, tetapi **kesetaraan PyTorch/ONNX belum diuji** pada perangkat lokal.
- Untuk verifikasi keamanan dan checksum, lihat [Model card](docs/id/model_card.md) dan [Recovery](docs/id/recovery.md).

## Instalasi Windows — inferensi tanpa melatih ulang
Persyaratan: Git, Python **3.11** (`py -3.11`), Node.js/npm yang kompatibel dengan lockfile, checkpoint V9.2 dari artefak sah, koneksi untuk memasang paket; CPU didukung tetapi lebih lambat.

```powershell
# 1. Clone (atau gunakan folder D:\porto\100 day\day 50 yang sudah ada)
git clone https://github.com/MENSTRUE/LitterHotspot.git
cd LitterHotspot

# 2. Pasang V9.2 .pt ke path yang dipakai backend, dari arsip yang sudah diperiksa:
# models\v92\models\champion_best.pt
# Check checksum: Get-FileHash .\models\v92\models\champion_best.pt -Algorithm SHA256

# 3. Backend — terminal pertama
py -3.11 -m venv backend\.venv
& .\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Push-Location backend
& .\.venv\Scripts\python.exe -m pytest tests -q
& .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
Pop-Location
```

Terminal PowerShell **kedua** (di root proyek):
```powershell
Set-Location .\frontend
npm ci
npm run build
npm run dev
```

Buka `http://127.0.0.1:5173/`, API `http://127.0.0.1:8000/docs`. **Skrip startup yang tersedia memasang dependensi ulang setiap kali dijalankan**; perintah manual di atas memisahkan setup dari start. Lihat [reproducibility](docs/id/reproducibility.md) dan [deployment lokal](docs/id/deployment.md).

### Smoke test API (tanpa klaim akurasi)
```powershell
Invoke-RestMethod http://127.0.0.1:8000/health
Invoke-RestMethod http://127.0.0.1:8000/api/v1/model
# Dari PowerShell 7+; atau unggah lewat antarmuka:
curl.exe -f -X POST -F "file=@assets/examples/day50_taco_real_sample.jpg" "http://127.0.0.1:8000/api/v1/predict?confidence=0.25&imgsz=960"
```
Lulus smoke test = mendapatkan JSON nyata; **bukan** bukti akurasi dataset. `GET /health` dan `/api/v1/model` hanya mengecek *file exists*, bukan loading model. Upload maksimum 12 MiB, resolusi terdekode maksimum 25 juta piksel, JPG/PNG/WebP, confidence 0,01–0,99, imgsz 320–1280 di backend.

## Struktur repository dan keamanan
`backend/` FastAPI; `frontend/` React/Vite; `notebooks/imported/downloads/` notebook Kaggle; `models/` registri (file besar lokal); `reports/` manifest/audit; `assets/` grafik/screenshot nyata; `docs/id/` dan `docs/en/` dokumentasi; `scripts/` startup. **Tidak ada folder `datasets/` dalam repo.** File `.env`, `.venv`, `node_modules`, `*.pt`, `*.onnx` dan ZIP di-ignore. Jangan push data, secrets, atau backup mentah.

API lokal mengizinkan CORS hanya untuk localhost:5173, belum memakai authentication/rate limiting. Jangan memublikasikan server langsung ke internet sebelum hardening. Gambar bukan anonim secara otomatis (bisa memuat orang/plat/metadata).

## Batasan dan roadmap
Kinerja domain luar TACO, data drone, deployment publik, penerapan GPS + waktu survei, kalibrasi confidence, uji SAHI, ONNX parity, pengujian beban, dan test blind independen **belum diverifikasi**. Prioritas berikutnya: (1) kunci checksum dan backup kedua, (2) audit provenance/lisensi gambar, (3) test ekspor PNG/JSON & E2E, (4) final held-out protokol transparan, (5) data lapangan GPS nyata untuk hotspot.

## FAQ singkat
- **Apakah model tersedia di Git?** Tidak. Salin checkpoint dari artefak Kaggle V9.2 yang sudah kamu simpan dan cocokkan SHA-256.
- **Mengapa 'Model available' tetapi predict gagal?** Indikator mengecek keberadaan file, bukan validitas runtime; cek log backend dan `docs/id/troubleshooting.md`.
- **Mengapa 34,44% bukan akurasi test?** Itu `val mAP50–95` pada split validation dan protokol 960 px.
- **Bisa langsung membuat peta hotspot?** Belum; perlu GPS dan timestamp lapangan nyata.

## Lisensi dan rujukan
`LICENSE` di repo saat audit masih berisi **placeholder “LICENSE NOT YET SELECTED”**, sehingga **tidak ada pemberian lisensi penggunaan ulang kode proyek** sampai pemilik memilih lisensi. Toolkit [TACO](https://github.com/pedropro/TACO) memiliki lisensi MIT untuk kode; hak gambar dan anotasi perlu diverifikasi terpisah. Lihat [Dataset card](docs/id/dataset_card.md), [Security & limitations](docs/id/limitations.md), serta artikel [Proença & Simões (2020)](https://arxiv.org/abs/2003.06975).

**Dokumentasi menyeluruh:** [Indonesia](docs/id/README.md) · [English](docs/en/README.md) · [Quality gate](docs/QUALITY_GATE.md) · [Disaster recovery](docs/id/recovery.md).
