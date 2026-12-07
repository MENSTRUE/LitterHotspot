# Methodology — COCO to YOLO detection

The source notebook is `notebooks/imported/downloads/litterhotspot.ipynb` (V9.2), supported by its V8.2 predecessor. Pipeline: initialize seed `42`, discover TACO COCO `annotations.json`, audit image and annotation IDs, normalize EXIF geometry, QA and conservatively clip boxes, inspect real overlays, run training gates, recover frozen hash-based split, build YOLO images/labels, reevaluate V8.2, fine-tune two V9.2 candidates, rank by **validation at the same 960px inference resolution**, then export PT/ONNX and bundle artifacts.

**EXIF alignment:** JPEG raw-pixel dimensions can differ from COCO's intended visible orientation. The notebook uses `ImageOps.exif_transpose`; 560 raw mismatches become 0, and 575 images have non-default EXIF orientation in V9.2. YOLO training images are written as correctly oriented RGB JPEGs with EXIF removed. COCO boxes are converted to normalized `class xc yc width height`, and the API returns pixel `xyxy` after oriented decoding.

**Annotation integrity:** of 4,784 source boxes, 4,777 are valid and 7 minimally clipped; there are no unresolved cases in the notebook's displayed audit. Two duplicate annotation-ID groups are diagnosed without silently deleting records. The original 60-category taxonomy must remain auditable; the trained target has **one class**.

**Leakage controls:** frozen split 1,050/225/225 follows the historical V6–V8.2 image hash identity. This does not prove absence of near-duplicate frames, same cameras or scenes. The V8.2 notebook notes that the test partition was previously exposed in V6/V7, so it cannot automatically be called a fresh blind test. No test data participates in V9.2 checkpoint selection. [Experiments](experiments.md) · [Evaluation](evaluation.md).
