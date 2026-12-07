# Disaster recovery — Day 50 LitterHotspot

## Inventaris yang harus bisa dipulihkan
1. **Git**: commit sumber, kode, notebook dan dokumentasi (`MENSTRUE/LitterHotspot`).
2. **Data asli**: TACO snapshot Kaggle atau ZIP sumber yang cocok dengan annotation/image hash (tidak di Git).
3. **Model**: V8.2 baseline `.pt`, V9.2 `champion_best.pt`, ONNX opsional dan JSON SHA-256 dari ZIP riset.
4. **Laporan**: ZIP artefak V8.2/V9.2, CSV validation ranking, source/EXIF audit, split manifest dan test exposure notes.
5. **Environment**: Python/runtime, pip requirements, Node lockfile, command dan OS.
6. **Backup kedua**: perlu berada di lokasi/media lain dengan hash terverifikasi; saat audit status **BELUM ADA BUKTI**.

## Prioritas restorasi (tanpa training ulang)
- **R0** Pastikan drive lokal dan ZIP artefak tersedia; jangan menghapus sumber. `Get-ChildItem -LiteralPath 'D:\porto\100 day\Environment_Datasets\Day50_LitterHotspot' -Force`.
- **R1** Pulihkan dari backup kedua (jika pernah dibuat), cek SHA-256 setiap file.
- **R2** Clone Git pada commit yang dicatat; salin checkpoint V9.2 dari arsip terpercaya ke `models/v92/models/champion_best.pt`.
- **R3** Pasang Python/Node dependensi; uji API+UI dan POST satu foto. Hindari retraining untuk pemulihan aplikasi.
- **R4** Jika dataset hilang, ambil ulang dari revisi Kaggle yang tepat lalu dari upstream [TACO](https://github.com/pedropro/TACO); versi [Zenodo v0.2](https://zenodo.org/records/3354286) tidak otomatis identik.
- **R5** Jika checkpoint tidak ada di semua backup, dokumentasikan kehilangan; retraining dari dataset/eksperimen yang sama adalah jalur terakhir dan hasilnya tidak dijamin identik.

## Perintah backup/cek integritas Windows
```powershell
$root='D:\porto\100 day\day 50'
$backup='E:\Backups\LitterHotspot'  # GANTI dengan disk kedua/drive cadangan NYATA
if (-not (Test-Path -LiteralPath (Split-Path $backup -Qualifier))) { throw 'Drive backup tidak tersedia' }
New-Item -ItemType Directory -Force -Path $backup | Out-Null
$paths=@(
  'models\v92\models\champion_best.pt',
  'models\v92\models\champion_best.onnx',
  'models\v82\models\champion_best.pt'
)
foreach($p in $paths){
  $src=Join-Path $root $p
  if(Test-Path -LiteralPath $src){
    $dst=Join-Path $backup $p
    New-Item -ItemType Directory -Force -Path (Split-Path $dst -Parent) | Out-Null
    if(Test-Path $dst){throw "Backup target exists: $dst (no overwrite)"}
    Copy-Item -LiteralPath $src -Destination $dst
    $a=(Get-FileHash $src -Algorithm SHA256).Hash
    $b=(Get-FileHash $dst -Algorithm SHA256).Hash
    if($a -ne $b){throw "Hash mismatch: $p"}
    Write-Host "BACKUP VERIFIED: $p | $a"
  }
}
```
**Penting:** skrip di atas hanya menyalin tiga kandidat bobot; simpan juga ZIP riset/dataset dari lokasi aslinya pada media kedua dan buat manifest terpisah. Jangan menganggap backup berhasil bila belum ada bukti hasil `Get-FileHash` pada dua disk. Jangan menyimpan secrets di backup publik.

## Recovery acceptance criteria
`git status` bersih; commit SHA tercatat; checkpoint hash cocok dengan manifest penelitian; `/health` dan `/api/v1/model` merespons; POST satu foto menghasilkan JSON kelas/coords nyata; UI menampilkan overlay; ZIP dataset cocok dengan version+hash; backup copy diuji dapat dibaca setelah restorasi. Hasilnya harus direkam dalam `reports/`, bukan hanya klaim.
