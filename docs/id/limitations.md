# Keterbatasan, keamanan dan batas klaim

## Ilmiah
Hanya single-class `litter`, bukan material classification, segmentation, geotagged hotspot atau drone-domain detector yang tervalidasi. TACO tidak mewakili semua lokasi/cahaya/skala/objek, dan latar clutter meningkatkan false positive/negative. Evaluasi validation 225 gambar adalah in-sample experimental selection; final test V9.2 independen belum tersedia. V6/V7 pernah melihat test, sehingga blind status harus ditinjau. Hash split tidak otomatis menangkap near-duplicate frame, subjek, kamera, atau scene.

## Engineering
Local FastAPI/React sudah diuji satu gambar melalui UI pengguna, tetapi tidak ada E2E otomatis pada Windows fresh install, test ekspor formal, CI produksi, scaling concurrency, runtime ONNX parity, pembuktian FPS, atau hardware target deployment. Backend `health` memeriksa keberadaan model, bukan readiness nyata. Python requirements rentang versi dapat drift; frontend lockfile membantu, tetapi belum ada SBOM. Server `--reload` tidak layak produksi.

## Keamanan & privasi
Endpoint belum memiliki auth, TLS, rate limiting, virus scan, audit log privasi, atau pembatasan klien selain CORS lokal. Input gambar bisa memuat wajah, plat, geolokasi EXIF (gambar diproses lokal dan tidak dipersistenkan dalam kode saat ini, tetapi jangan anggap semua metadata privasi otomatis terhapus dari file asli). Jangan membuka port ke jaringan publik. Model PT berbasis deserialisasi: muat hanya artefak dari sumber tepercaya dan hash yang cocok.

## Lisensi
File `LICENSE` menyatakan lisensi proyek belum dipilih; lisensi toolkit TACO MIT tidak otomatis memberikan izin terhadap seluruh foto. V9.2 notebook menunjukkan metadata gambar `None/CC/ODBL`, beberapa mungkin tidak punya lisensi redistribusi; perlu audit foto publik di `assets/examples/`. Periksa syarat Ultralytics dan bobot pretrained sebelum distribusi produk/model.

## Klaim terlarang sampai bukti ada
“GPS hotspot lapangan nyata”, “production-ready”, “held-out test mAP 34,44%”, “semua foto TACO bebas lisensi”, “model real-time”, “ONNX setara PyTorch”, “akurasi 70,8%”. Nilai 70,8% adalah mean confidence **satu gambar**; 2.675 ms adalah durasi pada satu percobaan, bukan benchmark dataset.
