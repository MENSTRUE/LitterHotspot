# Experiment history and model selection

Evidence sources are the two **executed, committed** Kaggle notebooks: `notebooks/imported/downloads/litterhotspot 82.ipynb` (V8.2) and `litterhotspot.ipynb` (V9.2). This documentation audit did not re-run them.

| Version | Experiment | Status |
|---|---|---|
| V8.1 | Raw image geometry/EXIF issue analyzed in later notebook | Original notebook absent |
| V8.2 | EXIF-aligned audit and YOLO baseline at 640/960 | Model artifacts local, not in Git |
| V9.1 | `optimizer=auto` overrode intended `lr0=0.00035` with AdamW 0.002 | Diagnostic history |
| V9.2 A | AdamW explicit, LR `5e-5`, train @960 | Validation champion |
| V9.2 B | AdamW explicit, LR `3e-5`, train @1280 | Ranked at 960 for comparability |
| V10 / SAHI | Intended inference-only comparison | No complete validated results available |

## Fixed 960px validation ranking
| Candidate | Train resolution | Validation @960 mAP50–95 | mAP50 | Recall |
|---|---:|---:|---:|---:|
| V8.2 reevaluated | historical | 0.33122235597664507 | 0.486853 | 0.437659 |
| **V9.2 A champion** | 960 | **0.34440069546001484** | 0.490685 | 0.447837 |
| V9.2 B | 1280 | 0.339883 | 0.481132 | 0.432570 |

All ranking values refer to the notebook's **225-image validation split**, which contains 786 instances. V8.2 also produced a diagnostic validation mAP50–95 **0.342948** when evaluated at 1280px, which should not be compared as the official fixed-960 ranking. The printed Ultralytics architecture summary had 72 fused layers and 11,125,971 parameters; verify actual loaded weights on recovery.

The V9.2 notebook exports PT plus ONNX (opset 18; printed approximate 42.8 MB ONNX), and a ZIP reported around 63.27 MB. Neither sizes nor filenames substitute for SHA-256 verification. The model's held-out V9.2 final result is unavailable. [Evaluation](evaluation.md) · [Model card](model_card.md).
