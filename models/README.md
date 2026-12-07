# Model registry — NO binary committed to Git

**Default local backend model path:** `models/v92/models/champion_best.pt`. Alternative path via `LITTERHOTSPOT_MODEL_PATH`. Earlier README incorrectly specified `models/best.pt`; this document follows `backend/app/core/config.py`.

| Version | Local filename | Purpose | Test status |
|---|---|---|---|
| V8.2 | `models/v82/models/champion_best.pt` | baseline comparison | user reported present locally |
| V8.2 | `models/v82/models/champion_best.onnx` | optional ONNX | parity not verified |
| V9.2 | `models/v92/models/champion_best.pt` | inference API default | 1 image inference shown in user screenshots |
| V9.2 | `models/v92/models/champion_best.onnx` | optional ONNX | export recorded, runtime parity not verified |

Research source: [Kaggle LitterHotspot notebook](https://www.kaggle.com/code/loliwibu/litterhotspot), V9.2 artifact archive `Day50_LitterHotspot_V92_Research_Artifacts.zip`. **No direct public model download URL or user checkpoint SHA-256 is verified.** Retrieve from the user's saved ZIP or the exact Kaggle version, not an arbitrary similarly named weight. Check `Get-FileHash -Algorithm SHA256` against the artifact's `reports/champion_model_sha.json`; if absent, status `UNVERIFIED`.

V9.2 A is single-class (`0:litter`); validation mAP50–95 0.34440069546001484 @960, not test. PT and ONNX binaries deliberately ignored by Git. Distribution rights must be reviewed before GitHub Releases/LFS publication. See [model card](../docs/id/model_card.md), [registry](../docs/id/model_registry.md), [recovery](../docs/id/recovery.md).
