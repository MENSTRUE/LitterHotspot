# Evaluasi, claim ledger dan batas interpretasi

## Validasi teramati dari output notebook V9.2
Pada *validation* 225 gambar dan 786 instance, ranking dengan resolusi evaluasi **960px** mencatat champion V9.2 A `mAP50–95 = 0.34440069546001484`, `mAP50 ≈ 0.490685`, `recall ≈ 0.447837`. V8.2 baseline `mAP50–95 = 0.33122235597664507`; V9.2 B `0.339883`. Peningkatan absolut champion atas baseline ≈ **0,013178** mAP50–95 (1,3178 poin persentase), bukan kenaikan 13% atau test improvement.

## Test dan metrik yang belum tersedia
**Held-out test V9.2: BELUM DIEVALUASI / tidak tersedia sebagai metrik final yang terbukti di repository.** Notebook V8.2 mengingatkan test V6/V7 sudah pernah terpapar pada sejarah riset; sebut hasil test lanjutan sebagai *exposed test* kecuali protokol independen baru tersedia. Per-class performance satu kelas saja tetap memerlukan confusion matrices/FP/FN yang diukur dari evaluasi konkret. Per-domain, aerial-drone, external set, calibrated confidence, throughput/FPS dan deployment CPU/GPU benchmark **belum diverifikasi**.

## Bukti inferensi UI lokal (bukan accuracy)
Screenshot sesi pengguna menunjukkan **7 bounding box**, rata-rata confidence **70,8%**, durasi pemanggilan model **2.675 ms**, kelas `litter` pada satu foto kaleng dan kemasan. Ini **satu smoke test** yang memperlihatkan jalur UI→API→checkpoint berfungsi, bukan mAP, recall, FPS atau akurasi seluruh dataset. Source foto: `assets/examples/day50_taco_sample_manifest.json`. Tidak diketahui apakah contoh berasal dari train, val atau test; jangan gunakan sebagai evaluasi independen.

## Ledger audit klaim
| Klaim | Bukti | Status | Risiko |
|---|---|---|---|
| 1.500 gambar, 4.784 anotasi | Output cell audit notebook V9.2 | Teramati dari notebook | Dataset version tidak dipin |
| Split 1050/225/225 | Output frozen split | Teramati dari notebook | Near-duplicates belum terbukti nihil |
| V9.2 val mAP50–95 34,4401% | Output ranking @960 | Teramati dari notebook | Tidak boleh dilabel test |
| Model bisa inferensi secara lokal | Screenshot real user + kode API | Teramati pada satu gambar | Belum replikasi lintas device |
| ONNX graph diekspor | Notebook export output | Teramati dari notebook | Runtime parity UNKNOWN |
| Checkpoint SHA-256 sama dengan sumber | Belum ada hash lokal terlampir | **Belum diverifikasi** | Substitusi model |
| GPS hotspot nyata | Registri lama menyebut blocked | **Belum tersedia** | Misleading geospatial analytics |
| Lisensi seluruh foto untuk GitHub publik | Metadata `None/CC/ODBL` | **Belum diverifikasi** | Hak cipta/atribusi |
| Backup di lokasi kedua | Tidak ada bukti path/checksum | **Belum diverifikasi** | Kehilangan artefak |

## Perbaikan yang disyaratkan
Simpan JSON evaluasi per split + checkpoint SHA, audit hasil prediksi pada set berlabel dan hitung per-class AP/PR/FN/FP, laporkan hardware serta protokol inferensi; buat held-out baru hanya bila bisa menjamin independensi. Jangan mengubah data test untuk mengejar metrik. [Eksperimen](experiments.md) · [Keterbatasan](limitations.md).
