# Model registry and artifact availability

| Model | Local checkpoint path | Format | Purpose | Verified availability |
|---|---|---|---|---|
| V8.2 | `models/v82/models/champion_best.pt` | Ultralytics PT | baseline | Reported present locally; excluded from Git |
| V8.2 | `models/v82/models/champion_best.onnx` | ONNX | optional runtime | Local existence reported; parity not verified |
| **V9.2** | `models/v92/models/champion_best.pt` | Ultralytics PT | default FastAPI model | Observed local inference; not in Git |
| V9.2 | `models/v92/models/champion_best.onnx` | ONNX | optional | Reported present locally, parity unknown |

**Download source:** Kaggle notebook https://www.kaggle.com/code/loliwibu/litterhotspot and its historically generated `Day50_LitterHotspot_V92_Research_Artifacts.zip`, which is not a proven public direct checkpoint URL. Record the exact Kaggle notebook version and compare the local PT SHA-256 with the `champion_model_sha.json` inside the matching ZIP. Check using `Get-FileHash .\models\v92\models\champion_best.pt -Algorithm SHA256`. No verified hash value was provided to this audit. The previous `models/README.md` pointed to `models/best.pt`; that path is **incorrect for the actual V0.2 backend default**.

Weights and formats are not committed to Git, by design. The second backup is not confirmed. [Model card](model_card.md) · [Recovery](recovery.md).
