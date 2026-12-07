# LitterHotspot — Status Penelitian

## Masalah dan ruang lingkup
Day 50 dari 100 Days of Projects meneliti deteksi objek sampah
satu kelas menggunakan dataset TACO dan model YOLO.

## Dataset dan provenance
Data penelitian berisi 1.500 citra TACO dan 4.784 anotasi objek
dari 60 kategori sumber yang dipetakan ke satu kelas: litter.
Taksonomi anotasi asli harus dipertahankan dalam dokumen audit.

## Pemeriksaan orientasi dan anotasi
Preprocessing V8.2 memperbaiki ketidaksesuaian orientasi EXIF.
Audit mencatat 4.777 bounding box valid, tujuh clipping minor,
dan nol mismatch orientasi yang belum diselesaikan.

## Split tetap
Train: 1.050 gambar
Validation: 225 gambar
Test: 225 gambar

Split tidak boleh diubah setelah eksperimen dilakukan.

## Riwayat eksperimen
- V8.2: baseline pembanding sebelumnya.
- V9.1: optimizer=auto mengubah pengaturan optimizer yang dimaksud.
- V9.2: AdamW dengan learning rate terkontrol, dipilih berdasarkan
  hasil validasi.
- V10: eksperimen perbandingan inferensi SAHI; belum merupakan
  benchmark lengkap yang terverifikasi.

V9.2 mencatat validation COCO mAP50-95 sekitar 0,3444.
Angka ini BUKAN hasil held-out test.

## Batasan klaim
Metrik final held-out test belum dibuktikan pada dokumen ini.
Jangan mengklaim precision, recall, mAP test, atau FPS tanpa hasil
eksekusi serta protokol pengujian yang jelas.

## Artefak model
Pertahankan arsip Kaggle V8.2 dan V9.2.
Audit isi, asal, dan hash checkpoint sebelum digunakan.
Validasi kesetaraan ONNX perlu inferensi nyata.

## Status aplikasi
Fondasi API lokal dan antarmuka dapat disediakan di repository.
Deployment dan kesiapan produksi belum diverifikasi.

## Keterbatasan
Objek kecil, perbedaan sudut pandang, konsistensi anotasi,
pergeseran domain, dan pemilihan threshold dapat memengaruhi
performa. Dataset TACO tidak otomatis membuktikan performa drone.

## Langkah verifikasi
1. Inventarisasi arsip eksperimen V8.2 dan V9.2.
2. Periksa provenance checkpoint dan preprocessing.
3. Uji inferensi API dengan checkpoint asli.
4. Uji integrasi antarmuka dan API.
5. Jalankan held-out evaluation dengan protokol tetap.