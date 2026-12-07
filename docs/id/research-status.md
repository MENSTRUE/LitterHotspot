# Status penelitian — LitterHotspot (ringkasan terkini)

> Diperbarui setelah audit dokumentasi 2026-12-07. Untuk laporan lengkap, gunakan [evaluation](evaluation.md), [experiments](experiments.md) dan [model card](model_card.md). Catatan awal yang mengatakan model belum dilatih sudah tidak berlaku untuk V9.2.

Notebook V9.2 yang **telah dieksekusi** mencatat TACO 1.500 image / 4.784 anotasi (60 kategori sumber → `0:litter`), EXIF non-default 575, raw mismatch 560 → 0 setelah transpose, 4.777 bbox valid + 7 minor-clipped, frozen train/val/test **1050/225/225**. Validation champion **0.34440069546001484 mAP50–95 pada 225 gambar, evaluasi 960px**. Itu bukan hasil test. Test V6/V7 pernah diekspos sebelumnya; final V9.2 blind test **belum terverifikasi**.

Dua model V8.2 dan V9.2 tersedia menurut log lokal, tidak ada binary di Git. [Unduh kembali model dari artefak Kaggle](model_registry.md) lalu verifikasi SHA-256. Aplikasi React/FastAPI V0.2 telah didemonstrasikan melalui satu foto asli (7 deteksi, confidence rata-rata 70,8%, 2675ms), bukan benchmark accuracy/FPS. ONNX parity, lisensi tiap foto, backup kedua dan GPS hotspot nyata masih belum terverifikasi. [Sumber dataset TACO asli](dataset_provenance.md).
