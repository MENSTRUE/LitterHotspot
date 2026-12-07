# LitterHotspot V0.2 — current local application status

**Implemented in code:** React/Vite UI, FastAPI API, actual YOLO V9.2 lazy loading, JPEG/PNG/WebP upload checks (12 MiB/25 MP), EXIF-normalized image preview, confidence/resolution controls, bbox overlay, detection table, JSON/PNG download logic and loading/error states. [Architecture/API contract](architecture.md).

**Manual smoke evidence:** one user session showed 7 `litter` boxes on one local TACO photo, 70.8% mean confidence and 2675ms reported inference. This is not validation/test mAP, confidence calibration or reproducible FPS. **Unverified:** multi-browser export behavior, clean OS install, user load, production hardening, public deployment, ONNX parity.

**Run:** `& '.\scripts\Start-Backend.ps1'` and `& '.\scripts\Start-Frontend.ps1'` in separate PowerShell terminals at repo root, then open `http://127.0.0.1:5173` / `http://127.0.0.1:8000/docs`. Backend default checkpoint **`models/v92/models/champion_best.pt`**, overridable with `LITTERHOTSPOT_MODEL_PATH`; binary is not in Git. [Detailed setup](deployment.md), [Recovery](recovery.md) and [Limitations](limitations.md).
