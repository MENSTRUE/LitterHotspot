# Dataset card — TACO satu kelas (LitterHotspot Day 50)

| Field | Isi yang didukung bukti |
|---|---|
| Asal | Pedro F. Proença & Pedro Simões, [TACO](https://github.com/pedropro/TACO), COCO |
| Mirror penelitian | `loliwibu/litterhotspot-dataset` di Kaggle; revision ID belum diverifikasi |
| Unit sampel | Gambar; anotasi instance objek; bukan event GPS |
| Volume | 1.500 image, 4.784 anotasi, 60 kategori COCO sumber (output notebook) |
| Target | Kategori asli digabung menjadi `0:litter` untuk YOLO detection |
| Split | 1.050 train / 225 val / 225 test, frozen by source identity/hash |
| Label QA | 4.777 valid + 7 clipped, 0 unresolved menurut V9.2 notebook |
| EXIF | 575 non-default orientation dalam notebook V9.2; 560 mismatch dimensi raw menjadi 0 pasca transpose |
| Collision | 2 grup collision annotation ID; seluruh baris tidak dibuang diam-diam |
| Lisensi | Toolkit MIT; metadata foto: None/CC/ODBL. Lisensi spesifik per gambar harus diperiksa |
| GPS | Tidak terbukti; tidak cocok untuk klaim hotspot geografis |
| Checksum | Audit katalog visual ada; SHA256 arsip dataset versi asli belum tersedia di repo |

**Batas penggunaan:** jangan mencampur split, jangan menganggap data sintetis sebagai observasi, jangan mendistribusikan foto berstatus `None` tanpa izin; pertimbangkan pergeseran domain, misannotation, dan variasi kondisi cahaya. [Provenance & pemulihan](dataset_provenance.md), [metodologi](methodology.md).
