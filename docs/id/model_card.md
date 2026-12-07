# Model card — LitterHotspot V9.2 champion

**Model ID:** `Day50-LitterHotspot-V92-A-gentle-960` · **status:** penelitian, satu smoke test lokal. **Tugas:** object detection satu kelas `litter` (class ID 0). **Framework:** Ultralytics YOLO/PyTorch. Output checkpoint tercatat sebagai 72 fused layers dan 11.125.971 parameter; perlu verifikasi langsung pada file yang dipulihkan.

## Intended use / non-use
Membantu visualisasi posisi sampah di foto lingkungan serta penelitian robustness objek kecil. Tidak dipakai untuk mengklaim GPS hotspot, berat sampah, kesesuaian regulasi, pengawasan keamanan, atau deployment berskala publik tanpa evaluasi.

## Data & lineage
TACO satu kelas; 1.500 gambar, 4.784 anotasi, 60 kategori sumber dipetakan menjadi `litter`; 1.050 train/225 val/225 test. EXIF orientation dinormalisasi dan minor clipping bbox diperbaiki; class order sumber dipertahankan dalam audit. Model V9.2 A adalah fine-tuning dari V8.2, optimizer AdamW eksplisit, `lr0=5e-5`, train `imgsz=960`, seed `42` (rincian lain tetap mengacu pada notebook `litterhotspot.ipynb`).

## Input/output dan preprocessing
Input di backend: file JPEG, PNG, atau WebP hingga 12 MiB; gambar terdecode maksimal 25 juta pixel. Pillow `ImageOps.exif_transpose` diterapkan, lalu `RGB`. Ultralytics `YOLO.predict` memproses PIL image dengan confidence `0.01–0.99` dan `imgsz 320–1280` (UI memberi pilihan 640/960/1280, default 960/conf .25). Respons memuat class dictionary, `[x1,y1,x2,y2]` piksel EXIF-normalized, skor, count, model filename, dan `inference_ms`. Skor **bukan probabilitas terkalibrasi**.

## Hasil yang boleh dikutip
- Validation @960, 225 gambar/786 instance: **mAP50–95 0.34440069546001484**, mAP50 ≈ 0.490685, recall ≈ 0.447837.
- Baseline V8.2 pada val @960: 0.33122235597664507. V9.2 B: 0.339883.
- Held-out V9.2 final: **tidak tersedia**; independence test V6/V7 pernah terkena re-use.
- Satu contoh inferensi UI: 7 deteksi, mean confidence 70,8%, waktu 2.675 ms di perangkat pengguna; **bukan dataset metric atau benchmark FPS**.

## File, checksum, distribusi
Runtime default **`models/v92/models/champion_best.pt`**. User env override `LITTERHOTSPOT_MODEL_PATH`. Model `.pt` dan `.onnx` berada dalam ZIP `Day50_LitterHotspot_V92_Research_Artifacts.zip` unduhan Kaggle; binary tidak di Git. Hash SHA-256 **BELUM TERVERIFIKASI** dari file pengguna pada audit ini; dapatkan dari `Get-FileHash` dan cocokkan dengan `reports/champion_model_sha.json` di ZIP. Ukuran di log notebook: PT ≈ 21,5 MB, ONNX ≈ 42,8 MB, ZIP ≈ 63,27 MB; ukuran bukan verifikasi identitas. ONNX graph export ≠ parity runtime; belum diuji.

## Bias, kegagalan dan keamanan
Sampah kecil, latar daun, cahaya, occlusion, sudut kamera, class imbalance asli, dan image copyright bisa memengaruhi hasil. Domain drone/GPS tidak terwakili secara teruji. API lokal membatasi file/pixel, tetapi belum auth, rate limiting, antivirus, atau pentest. Lisensi distribusi bobot perlu meninjau lisensi Ultralytics/upstream dan gambar TACO secara terpisah.

**Recovery:** [model registry](model_registry.md) · [reproducibility](reproducibility.md) · [disaster recovery](recovery.md).
