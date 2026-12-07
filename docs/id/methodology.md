# Metodologi — dari COCO ke YOLO detection

## Tujuan dan urutan
Penelitian menggunakan TACO COCO 60 kelas sumber untuk satu target deteksi (`0:litter`). Tahapan berdasarkan notebook `notebooks/imported/downloads/litterhotspot.ipynb`: setup seed `42` → baca `data/annotations.json` → validasi image IDs dan annotation IDs → koreksi koordinat EXIF → audit bbox → visual preview → *pretrain gate* → split frozen → dataset YOLO ter-normalisasi → validasi V8.2 → fine-tuning V9.2 → ranking validation @960 → ekspor model dan ONNX → ZIP artefak.

## Orientasi dan koordinat
JPEG dengan EXIF orientasi tidak dibaca langsung sebagai geometri final. Notebook memakai `PIL.ImageOps.exif_transpose` dan mencocokkan dimensi hasil dengan COCO. Hasil output V9.2: raw mismatch 560/1.500; setelah normalisasi mismatch 0; 575 memiliki EXIF bukan 1. Saat membangun data YOLO, foto disimpan ulang JPEG RGB tanpa EXIF orientasi dan bbox dikonversi ke `class x_center y_center width height` ternormalisasi. Dalam aplikasi, hasil `xyxy` kembali ke koordinat gambar setelah orientasi.

## Kebijakan box dan kelas
4.784 anotasi menghasilkan 4.777 bbox valid dan 7 box yang di-clip minor. Perubahan tidak boleh membuat label sampah fiktif. Simpan annotation ID collision untuk audit; jangan paksa ID unik dengan membuang baris tanpa verifikasi. Label target 0 adalah `litter`, bukan 60-class detector ataupun segmentasi.

## Split, identitas dan risiko leakage
1.050 train, 225 validation, 225 test; split V6/V7/V8.2 dibekukan dan diturunkan kembali dari payload notebook berbasis hash. Rebuild hanya boleh lanjut bila identitas citra konsisten. Ini mencegah perombakan split manual; belum membuktikan bebas *near-duplicate* atau kesamaan lokasi/frame. Test pernah dibuka pada riwayat pengembangan V6/V7 (notebook V8.2) sehingga status independensinya perlu disebut transparan.

## Selection dan evaluation
Bandingkan checkpoint pada validation 960px yang sama. Data test tidak dipakai untuk mengurutkan V9.2. Hasil dipisahkan per split dan resolusi. `imgsz=1280` hanya diagnostik bila bukan kondisi ranking resmi. Untuk ekspor ONNX, graph check bukan parity prediksi. [Laporan eksperimen](experiments.md) · [Evaluation](evaluation.md).
