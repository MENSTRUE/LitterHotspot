# Original executed Kaggle notebooks — Day 50

These notebook files are **actually committed** under `notebooks/imported/downloads/`, not generated synthetic templates:
- [`litterhotspot 82.ipynb`](imported/downloads/litterhotspot%2082.ipynb) — V8.2; EXIF-aligned TACO, bbox QA, hash-frozen split, YOLO baseline, validation/experimental outputs.
- [`litterhotspot.ipynb`](imported/downloads/litterhotspot.ipynb) — V9.2; fixed AdamW optimizer, LR 5e-5/3e-5 fine-tuning candidates, baseline comparison @960, champion selection, ONNX export, artifact ZIP.

**Dataset Kaggle input:** `/kaggle/input/datasets/loliwibu/litterhotspot-dataset`; **V8.2 checkpoint input for V9.2:** `/kaggle/input/datasets/loliwibu/checkpoint-8-2-litterhotspot`; output `/kaggle/working/day50_litterhotspot_v92`. Dataset is not included in Git. Use the correct Kaggle revisions and verify annotation+split hashes before execution.

Reproduction order: inspect source + license → attach correct dataset → run V8.2 dataset QA/split and baseline (or attach verified prior baseline) → run V9.2 audit/pretrain gate → train A/B with explicit AdamW → validate both @960 → freeze winner → only then evaluate eligible held-out data with historic test-exposure caveat → export/checkpoint hash. **Do not retrain for normal app recovery.**

Notebook outputs contain 1,500 images, 4,784 boxes, 60 source classes, split 1050/225/225 and champion validation mAP50–95 0.34440069546001484. These outcomes are notebook-sourced, not re-executed by this documentation audit. They do not establish external-domain accuracy or V9.2 fresh held-out performance. [Methodology](../docs/id/methodology.md) · [Experiments](../docs/id/experiments.md).
