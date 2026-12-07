# Reports, audit evidence and local-only artifact bundles

**Actually committed files:** `reports/asset_catalog.csv` (V8.2 and V9.2 image provenance/checksums). `reports/experiments/v82/` and `reports/experiments/v92/` are deliberately `.gitignore`-excluded local extraction directories; do not link to them as if public GitHub files. `reports/backups/` is local-only, not an independent backup.

Expected local source artifacts from the user's Kaggle downloads: `Day50_LitterHotspot_V82_Research_Artifacts.zip`, `Day50_LitterHotspot_V92_Research_Artifacts.zip`, with reports, figures and model binaries. The V9.2 notebook creates `reports/champion_model_sha.json`, `fixed960_validation_ranking.csv`, pretrain gates, and EXIF/annotation diagnostics; ZIP/metrics files themselves have not been committed here. Do not quote unknown metrics.

**Validation evidence in executed notebook:** champion V9.2 A 0.34440069546001484 mAP50–95 @960; V8.2 baseline 0.33122235597664507; V9.2 B 0.339883. Final held-out V9.2 remains unavailable; historic test exposure is documented. Treat runtime screenshot (7 detections, 70.8% mean confidence, 2675ms) separately from model metrics. For provenance, see [evaluation ledger](../docs/id/evaluation.md), [experiments](../docs/id/experiments.md), and [recovery](../docs/id/recovery.md).
