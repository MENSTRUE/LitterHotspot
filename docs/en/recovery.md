# Disaster recovery and second-copy backup

## Recovery inventory
**Git source:** repo and pinned commit. **Original dataset:** TACO archive/verified Kaggle revision and `annotations.json`. **Model:** V8.2/PT, V9.2/PT, optional ONNX, original JSON SHA-256. **Research output:** source audit, frozen split, validation CSV, model lineage and full V8.2/V9.2 ZIP. **Environment:** Python/Node versions and frontend lockfile. **Second backup:** not yet evidenced in this audit. A folder on the same disk is not an independent backup.

## Ordered steps
1. Search existing local dataset/model archives and record hashes; do not delete originals. Check `D:\porto\100 day\Environment_Datasets\Day50_LitterHotspot` and the user's Downloads.
2. If a verified copy exists on a *different disk or account*, compare SHA-256 and restore from that first.
3. Clone repository at recorded commit, restore `models/v92/models/champion_best.pt` from the trusted V9.2 artifact and verify hash against source manifest.
4. Install Python 3.11 and Node dependencies and run API and frontend tests, then the real-image smoke request. No retraining required in the normal case.
5. If dataset archive is missing, use the exact Kaggle revision, then upstream [TACO](https://github.com/pedropro/TACO) or [Zenodo v0.2](https://zenodo.org/records/3354286) **only after matching source versions**.
6. If all checkpoint copies are lost, document that recovery limitation; retrain only as a last resort and never imply byte-identical reproducibility.

## Safe second-disk copy example
```powershell
$root='D:\porto\100 day\day 50'
$backup='E:\Backups\LitterHotspot' # replace with a real second drive
if (-not (Test-Path (Split-Path $backup -Qualifier))) { throw 'Backup drive unavailable' }
New-Item -ItemType Directory -Force -Path $backup | Out-Null
$rel='models\v92\models\champion_best.pt'
$src=Join-Path $root $rel; $dst=Join-Path $backup $rel
if (-not (Test-Path $src)) {throw 'Source checkpoint missing'}
if (Test-Path $dst) {throw 'Refusing overwrite of existing backup'}
New-Item -ItemType Directory -Force -Path (Split-Path $dst -Parent) | Out-Null
Copy-Item -LiteralPath $src -Destination $dst
if ((Get-FileHash $src -Algorithm SHA256).Hash -ne (Get-FileHash $dst -Algorithm SHA256).Hash) {throw 'Backup hash mismatch'}
'Backup checkpoint verified'
```
Save the dataset and complete experiment ZIPs separately on the second medium, along with hashes and original download metadata. Recovery passes only when restored code commit is known, checkpoint checksum matches, UI/API real-image smoke test works and the data version/hash can be reconstructed. [Indonesian recovery](../id/recovery.md) has an expanded file inventory.
