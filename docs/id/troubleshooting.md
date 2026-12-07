# Troubleshooting Windows, Git dan inferensi

| Gejala | Penyebab yang mungkin | Pemeriksaan | Langkah pemulihan |
|---|---|---|---|
| `npm EPERM` pada `node_modules/@babel` | proses Node/file lock | tutup instalasi/npm/Vite ganda | ulang `npm ci` hanya setelah tidak ada lock; jangan hapus tanpa backup/scope |
| `npm SIGINT` | proses diinterupsi | lihat akhir log npm | jalankan `npm ci` lagi sampai exit code 0 |
| pip `Operation cancelled by user` | instalasi belum selesai | `python -m pip check` | install ulang deps, tunggu proses selesai |
| `ModuleNotFoundError: app` | uvicorn dijalankan dari root salah | `Get-Location` | pindah ke `backend/` lalu `python -m uvicorn app.main:app` |
| `Checkpoint available` tapi prediksi 503 | file ada tetapi invalid/incompatible | lihat backend console dan hash | cocokkan PT V9.2 dengan arsip, cek Ultralytics version |
| 415, 413 atau 422 | MIME salah, file >12 MB, image corrupted/EXIF/pixel, query invalid | status HTTP + response detail | gunakan JPG/PNG/WebP yang valid, <=12 MB <=25MP, conf 0.01–0.99 |
| UI `API offline` | backend belum jalan atau URL mismatch | `Invoke-RestMethod http://127.0.0.1:8000/health` | hidupkan API, periksa VITE_API_URL/CORS |
| No detections | threshold/objek berbeda dari domain | foto & slider | coba conf 0.15, bandingkan ground truth; jangan langsung sebut gagal/benar |
| `git add .` mengikutkan `node_modules` | ignore terlambat dan staging file besar | `git diff --cached --stat`, `git ls-files` | `git restore --staged :/`; edit ignore; `git rm --cached` untuk file **tracked** tanpa menghapus file lokal |
| ZIP dataset / notebook tidak sama | versi Kaggle berubah | hash dan version ID | pulihkan salinan tepat, jangan campur hasil |
| Gambar sampel ternyata histogram | pemilihan gambar pertama dari assets | buka file manual | gunakan contoh nyata `assets/examples/day50_taco_real_sample.jpg`; sumber tercatat di manifest |

## Pemeriksaan minimal sebelum membuat issue
Simpan versi OS/Python/Node, `git rev-parse HEAD`, model SHA-256, log status HTTP, contoh request (tanpa data pribadi), dan error terakhir. Jangan unggah secret, `node_modules`, atau seluruh dataset untuk debugging.
