# Real visual assets and their provenance

- **plots**: `day50_v82_object_sizes_3e42a38e6973.png`, `day50_v92_object_sizes_3e42a38e6973.png`: same SHA-256 `3e42...`; distribution QA, not training performance. `day50_v82_visual_bbox_audit_ae7590e49fde.png`, `day50_v92_visual_bbox_audit_ae7590e49fde.png`: same SHA-256 `ae759...`; source annotation review, not an independent prediction benchmark.
- **examples**: `day50_taco_real_sample.jpg`, real TACO photo from a local Day44 TACO extraction. Manifest with exact source path/hash at [`day50_taco_sample_manifest.json`](examples/day50_taco_sample_manifest.json). `day50_test_image.png` is a histogram selected in an earlier faulty sample script; **not** a litter example and must not be shown as ground truth.
- **screenshots**: `Screenshot 2026-12-07 135530.png` and `Screenshot 2026-12-07 135541.png`: screenshots supplied during local app demonstration. No independent end-to-end test suite.
- **diagrams**: no actual diagram image currently committed; architecture is shown via code-grounded Mermaid in [architecture docs](../docs/id/architecture.md).

`reports/asset_catalog.csv` links the V8.2/V9.2 extracted figure names to local `assets/` copies using SHA-256. No synthetic screenshots/plots may be presented as experiments. **Public redistribution rights for the sample TACO photo need per-image verification**; MIT on the toolkit does not establish a blanket image license. [Dataset provenance](../docs/id/dataset_provenance.md) · [evaluation](../docs/id/evaluation.md).
