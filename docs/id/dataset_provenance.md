# Provenance dataset dan cara mendapatkan ulang

## Sumber asli: TACO
**Nama:** TACO — Trash Annotations in Context. **Pembuat:** Pedro F. Proença dan Pedro Simões. **Tujuan:** anotasi sampah lingkungan untuk deteksi/segmentasi. **Sumber upstream:** [https://github.com/pedropro/TACO](https://github.com/pedropro/TACO); **arsip historis terbitan Zenodo v0.2 (2019):** [https://zenodo.org/records/3354286](https://zenodo.org/records/3354286); **paper:** https://arxiv.org/abs/2003.06975. **Dataset kerja untuk notebook:** [https://www.kaggle.com/datasets/loliwibu/litterhotspot-dataset](https://www.kaggle.com/datasets/loliwibu/litterhotspot-dataset) (`/kaggle/input/datasets/loliwibu/litterhotspot-dataset`). URL Kaggle tercantum dari notebook, tetapi akses publik, revisi/version ID, dan lisensi snapshot tersebut **belum terverifikasi**.

**Jangan menyamakan** arsip Zenodo v0.2 dengan snapshot Kaggle secara byte-for-byte: tidak ada pembuktian checksum yang menghubungkan keduanya. Arsip Zenodo v0.2 mengiklankan `TACO.zip` ukuran 1,1 GB dengan MD5 `5c674548402b142d5a27a1f7b6a653f3`; **MD5 ini hanya untuk arsip Zenodo versi tersebut, bukan ZIP lokal pengguna**. Tanggal akses historis dataset lokal belum diketahui.

## Volume, lisensi dan anotasi
V9.2 notebook output: 1.500 image, 4.784 anotasi, 60 kategori sumber, 2 grup collision annotation ID; total 4.777 bbox valid dan 7 minor-clipped. Metadata lisensi image pada notebook: `None:715`, `CC:319`, `ODBL (c) OpenLitterMap & Contributors:466`. Angka tersebut hitungan metadata, **bukan** pernyataan semua berkas boleh dipublikasikan. Toolkit GitHub TACO berlisensi MIT; hak foto, metadata, dan label pihak ketiga perlu audit terpisah, termasuk syarat atribusi dan non-CC image.

**Distribusi gambar contoh saat ini:** [`assets/examples/day50_taco_real_sample.jpg`](../../assets/examples/day50_taco_real_sample.jpg) di repo dengan manifest hash [`day50_taco_sample_manifest.json`](../../assets/examples/day50_taco_sample_manifest.json). Provenance lokal manifest menunjukkan foto `.../Day44_RiverTrash_Detector/_LOCAL_LABEL_INSPECTION/single_image/TACO/data/batch_2/000035.JPG`. Jangan mengganti asalnya menjadi “dari arsip Day50” tanpa bukti.

## Lokasi dan registri
- Lokal menurut [`docs/DATASET_REGISTRY.md`](../DATASET_REGISTRY.md): `D:\porto\100 day\Environment_Datasets\Day50_LitterHotspot\TACO.zip` dan `Day50_Kaggle_Dataset.zip` (**keberadaan fisik & hash belum diperiksa dari sini**).
- Notebook Kaggle: `https://www.kaggle.com/datasets/loliwibu/litterhotspot-dataset`; folder input `/kaggle/input/datasets/loliwibu/litterhotspot-dataset`; output penelitian `/kaggle/working/day50_litterhotspot_v92`.
- Arsip hasil eksperimen V8.2/V9.2 milik pengguna: `Day50_LitterHotspot_V82_Research_Artifacts.zip` dan `...V92...zip`; file ZIP tidak tersimpan di Git.
- Backup kedua **belum diverifikasi**. Folder lokal yang sama dengan file asli **bukan backup**.

## Cara mendapatkan ulang (urutan aman)
1. **Cari salinan lokal** berdasarkan path registri dan cek ZIP dengan `Test-Path`; verifikasi `Get-FileHash -Algorithm SHA256` dan `Expand-Archive` hanya ke staging kosong.
2. **Cari backup kedua** pada disk/drive terpisah, bandingkan SHA-256 dengan manifest pribadi (manifest backup masih perlu dibuat).
3. **Cek dataset Kaggle** terpasang dari akun berwenang dan lihat *version history*, bukan mengunduh revisi terbaru secara otomatis.
4. **Unduh dari sumber resmi** jika backup tidak ada: clone `https://github.com/pedropro/TACO`, baca `data/annotations.json`, lalu jalankan `python download.py` sesuai README upstream; unduhan foto bergantung konektivitas URL asli. Alternatif paket Zenodo v0.2 hanya bila versi dan kecocokannya sudah diverifikasi.
5. Selalu periksa jumlah gambar/anotasi, urutan kategori, geometri dan hash split sebelum menjalankan ulang notebook V8.2/V9.2.

## GPS, timestamp dan survei lapangan
`field_survey_gps_TEMPLATE.csv` hanyalah template; `field_survey_SYNTHETIC_DEMO.csv` adalah **sintetis**. Tidak ada bukti foto TACO memiliki GPS+timestamp survei asli yang layak untuk peta hotspot. Fitur hotspot spasial **blocked** sampai data lapangan asli memiliki provenance dan izin.

## Manifest yang harus diisi saat pemulihan
`source_url`, `dataset_revision`, `downloaded_utc`, `sha256_archive`, `sha256_annotations`, `image_count`, `annotation_count`, `class_order`, `split_manifest_sha256`, `license_review`, `backup_copy_path`, `backup_sha256`, `operator`. Tulis `BELUM_TERVERIFIKASI`, bukan hash atau tanggal rekaan.
