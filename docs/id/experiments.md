# Eksperimen dan lineage

**Sumber:** notebook asli yang disimpan di `notebooks/imported/downloads/litterhotspot 82.ipynb` (V8.2) dan `litterhotspot.ipynb` (V9.2); output cell tertanam, bukan hasil re-eksekusi audit dokumentasi.

| Tahap | Tujuan | Kondisi |
|---|---|---|
| V8.1 (referensi notebook) | Diagnosa metadata/EXIF | V8.2 menjelaskan masalah raw geometry/EXIF; notebook V8.1 tidak ada di repo |
| V8.2 | Dataset QA + YOLO baseline 640/960 | Checkpoint disalin ke artefak lokal, tidak di Git |
| V9.1 | Fine-tuning | `optimizer=auto` mengabaikan `lr0=0.00035` dan memilih AdamW 0.002, sehingga eksperimen tidak mencapai konfigurasi yang dimaksud |
| V9.2 A | `AdamW`, LR 5e-5, train @960 | Champion @960 validation |
| V9.2 B | `AdamW`, LR 3e-5, train @1280 | Dibandingkan ulang @960, bukan champion |
| V10 SAHI | Benchmark inference alternatif | Belum ada hasil lengkap yang berhasil diverifikasi |

## Model selection protokol tetap
| Model | Train imgsz | Ranking eval imgsz | mAP50–95 val | mAP50 val | Recall val |
|---|---:|---:|---:|---:|---:|
| V8.2 frozen checkpoint | tidak dicantumkan pada ranking ini | 960 | 0.33122235597664507 | 0.486853 | 0.437659 |
| **V9.2 A** | 960 | 960 | **0.34440069546001484** | 0.490685 | 0.447837 |
| V9.2 B | 1280 | 960 | 0.339883 | 0.481132 | 0.432570 |

Log tambahan V8.2 @1280: **0.3429480586499267**, diagnostik pada resolusi berbeda, tidak digunakan untuk peringkat @960. Validation V9.2 dilakukan atas 225 gambar/786 instance. Angka presisi/recall pada tabel bersumber dari output ringkasan notebook, bukan kalibrasi probabilitas. Arsitektur checkpoint dalam output Ultralytics: model fused 72 layers, 11.125.971 parameter; verifikasi kelas dan model signature tetap perlu saat recovery.

## Bukti artefak dan pelaporan
- ZIP hasil V9.2 tercatat `Day50_LitterHotspot_V92_Research_Artifacts.zip` (sekitar 63,27 MB dalam log notebook). **Nama/ukuran bukan checksum.**
- Output notebook menunjukkan ekspor `.onnx` 42,8 MB, opset 18; paritas ONNX/PyTorch belum diuji.
- CSV ranking, `champion_model_sha.json`, frozen split, gate dan log lengkap berada pada ZIP lokal; beberapa artefak tidak dipublikasikan ke Git. Dua grafik audit terpasang sebagai visual di `assets/plots`.
- Tidak ada angka held-out test final V9.2 yang dapat dikutip dari repo. [Evaluasi](evaluation.md) · [Model card](model_card.md).
