# Reproducibility — dua jalur berbeda

## A. Inferensi tanpa training ulang (disarankan)
1. Clone repo pada commit yang diketahui, misalnya `git clone https://github.com/MENSTRUE/LitterHotspot.git` dan `git rev-parse HEAD`; jangan selalu bergantung pada `main` yang bergerak.
2. Temukan ZIP V9.2 pada Downloads/backup Kaggle; verifikasi isi ZIP dan salin **hanya** `models/champion_best.pt` ke `models/v92/models/champion_best.pt`. Tidak perlu melatih ulang YOLO.
3. Hitung hash file dengan `Get-FileHash -Algorithm SHA256` dan cocokkan dengan `reports/champion_model_sha.json` dari bundle **yang sama**. Jika manifest tidak ada, tandai identitas belum terverifikasi.
4. Gunakan Python 3.11; buat `backend/.venv`, install `backend/requirements.txt`. Di folder `backend`, jalankan `python -m pytest tests -q` untuk API contract (ada mock test, bukan akurasi).
5. Di folder `frontend`, jalankan `npm ci`, `npm run build`, `npm run dev`. Backend `python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`.
6. Uji `GET /health`, `GET /api/v1/model`, POST satu foto nyata. Simpan respons JSON dan environment sebagai bukti replikasi. Lokasi default model bisa diubah dengan env `LITTERHOTSPOT_MODEL_PATH`.

## B. Retraining untuk audit penelitian
1. Identifikasi revisi **tepat** dataset Kaggle `/kaggle/input/datasets/loliwibu/litterhotspot-dataset` atau snapshot upstream TACO yang hash-nya cocok. Jangan menggantinya dengan Zenodo versi lain tanpa membandingkan image IDs dan annotation hash.
2. Buka `notebooks/imported/downloads/litterhotspot 82.ipynb`, aktifkan Kaggle GPU; audit EXIF, annotation QA, frozen split identity, kelas tunggal. Gunakan artifact V8.2 yang benar (atau training ulang jika harus mereproduksi V8.2).
3. Buka `notebooks/imported/downloads/litterhotspot.ipynb` V9.2; mount dataset + `checkpoint-8-2-litterhotspot` pada path yang tertulis di notebook; jangan memilih checkpoint berdasar nama tanpa hash.
4. Jalankan sesuai config notebook: seed 42; optimizer AdamW eksplisit; candidate A lr 5e-5 @960 dan B lr 3e-5 @1280; urutkan validasi kembali **@960**.
5. Jalankan `RUN_TEST=False` untuk selection. Audit `fixed960_validation_ranking.csv` dan champion hash sebelum menganggap berhasil. Jangan mengejar nilai identik absolut karena perangkat, library, nondeterminism dan runtime dapat berbeda.
6. Setelah pemilihan dibekukan, evaluasi test hanya dengan pelaporan status *previously exposed* bila test V6/V7 sudah pernah dilihat. Untuk blind test benar-benar independen, buat dataset eksternal baru dan catat provenance.
7. Ekspor `.pt` dan `.onnx`, audit checksum, jalankan tes paritas ONNX vs PyTorch jika akan menggunakan ONNX, simpan output laporan dan environment.

## Keterbatasan reproduksi
`frontend/package-lock.json` tersedia di Git; backend `requirements.txt` memakai rentang versi sehingga **belum fully pinned**. Python Kaggle notebook pada output menggunakan Python 3.13.16, Torch 2.11.0+cu130, Ultralytics 8.4.227 dan GPU Tesla T4. Ini berbeda dari setup runtime lokal Python 3.11 dan bukan jaminan numerik identik.

Panduan operasional lengkap: [Recovery](recovery.md), [Model](model_card.md), [Data](dataset_provenance.md).
