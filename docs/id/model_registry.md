# Registri model dan artifact availability

| ID | Runtime path lokal | Format | Fungsi | Status |
|---|---|---|---|---|
| V8.2 baseline | `models/v82/models/champion_best.pt` | PyTorch Ultralytics | pembanding | Dilaporkan tersedia lokal, tidak di Git |
| V8.2 export | `models/v82/models/champion_best.onnx` | ONNX | opsi runtime | Disalin lokal menurut log, parity tidak diketahui |
| **V9.2 champion** | `models/v92/models/champion_best.pt` | PyTorch Ultralytics | default backend | **Teruji inferensi pada satu gambar di perangkat pengguna**; tidak di Git |
| V9.2 export | `models/v92/models/champion_best.onnx` | ONNX | opsi runtime | tersedia menurut log pengguna; parity belum diverifikasi |

**Status distribusi model:** LOKAL, lokasi backup kedua BELUM TERVERIFIKASI, URL binary publik BELUM TERVERIFIKASI. [Kaggle notebook sumber](https://www.kaggle.com/code/loliwibu/litterhotspot) menyimpan output ZIP penelitian; unduh dari sesi atau versi Kaggle yang benar. Untuk cek lokal: `Get-FileHash .\models\v92\models\champion_best.pt -Algorithm SHA256`. Bandingkan dengan `champion_model_sha.json` hasil ZIP V9.2 (jangan karang nilai). Jangan memakai `models/best.pt`; panduan lama tersebut sudah usang dibanding konfigurasi kode API V0.2.

Untuk atribut input/output, training dan batas pemakaian, lihat [Model card](model_card.md). Checksum arsip dan revisi dataset perlu dicatat dalam manifest eksternal yang dipelihara oleh pemilik.
