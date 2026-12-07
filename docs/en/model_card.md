# Model card — LitterHotspot V9.2 champion

**ID:** `Day50-LitterHotspot-V92-A-gentle-960`; research-stage Ultralytics YOLO object detector. **Class mapping:** `0:litter`; 60 original TACO categories are mapped to one box-detection class. The notebook reports a 72-layer fused model with 11,125,971 parameters; re-check with the recovered weight file before deployment.

## Intended use and exclusions
Visual inspection of environmental photographs and research on detecting relatively small litter objects. Not verified for geographic hotspot reconstruction, aerial/drone deployment, waste weight, operational safety, or unrestricted public service.

## Training lineage
TACO 1,500 images / 4,784 annotations, with frozen train/val/test 1,050/225/225; EXIF-aligned JPEG and conservative box correction. V9.2 A fine-tunes V8.2 with explicit AdamW learning rate `5e-5`, training resolution 960 and seed 42. More hyperparameters remain in `notebooks/imported/downloads/litterhotspot.ipynb`.

## Input/output
Backend accepts JPEG/PNG/WebP up to 12 MiB and 25 million decoded pixels. Pillow transposes EXIF into RGB; Ultralytics handles model preprocessing/letterboxing. API accepts `confidence=0.01–0.99` and `imgsz=320–1280` (UI choices 640, 960, 1280); outputs class names, confidence, EXIF-normalized pixel `xyxy`, count, model basename and elapsed model-call milliseconds. Confidence is **not a calibrated correctness probability**.

## Quantitative results
Valid @960 on 225 images, 786 instances: **mAP50–95 0.34440069546001484**, mAP50 ≈0.490685, recall ≈0.447837. Baseline V8.2 val @960 ≈0.33122235597664507; V9.2 B ≈0.339883. **No verified V9.2 final held-out metric**. A single local GUI screenshot shows seven detections, mean confidence 70.8%, elapsed 2675 ms; this is a smoke test rather than model accuracy or throughput.

## Artifacts and hash
FastAPI default path `models/v92/models/champion_best.pt`; override with `LITTERHOTSPOT_MODEL_PATH`. PT and ONNX are stored in the downloaded V9.2 Kaggle research artifact ZIP, not Git. Approximate sizes printed by notebook: PT 21.5 MB, ONNX 42.8 MB, ZIP 63.27 MB. Exact local SHA-256 **UNVERIFIED**; derive by `Get-FileHash` and compare with the ZIP's `champion_model_sha.json`. ONNX export and graph checks do not prove runtime output parity.

## Risks
TACO licensing and per-image rights, small/occluded litter, backgrounds/leaves, domain shift, class imbalance and confidence calibration must be considered. Do not load untrusted `.pt` files: PyTorch model deserialization has security implications. Upstream Ultralytics model licensing and the project's unresolved code license need review before distributing weights or a commercial deployment. [Recovery](recovery.md) · [Limitations](limitations.md).
