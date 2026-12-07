# Research status — LitterHotspot (current summary)

> Updated after the 2026-12-07 documentation audit. See [evaluation](evaluation.md), [experiments](experiments.md) and [model card](model_card.md) for complete evidence. Previous statements that no training had occurred are obsolete for V9.2.

The **executed** V9.2 notebook records 1,500 TACO images / 4,784 source annotations (60 original categories → `0:litter`), 575 non-default EXIF orientations, 560 raw mismatches reduced to zero after transpose, 4,777 valid + 7 minor-clipped boxes, and frozen **1050/225/225** train/val/test. Champion **validation mAP50–95 is 0.34440069546001484** on 225 images at 960px; it is **not** a test result. Historical V6/V7 exposed the test partition, and final blind V9.2 evaluation is unverified.

V8.2/V9.2 binaries are reported in the user's local system, not Git; recover them from [Kaggle artifacts](model_registry.md) and verify SHA-256. The V0.2 React/FastAPI UI has one demonstrated real-image run (7 boxes, 70.8% mean confidence, 2675ms). This is not benchmark accuracy/FPS. ONNX runtime parity, individual image licenses, independent backup, and real GPS hotspot capability are unverified. [Original TACO dataset](dataset_provenance.md).
