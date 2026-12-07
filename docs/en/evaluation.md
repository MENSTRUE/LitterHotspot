# Evaluation and evidence ledger

**Confirmed in committed notebook output, not independently rerun:** V9.2 A champion **validation mAP50–95 0.34440069546001484** with mAP50 ≈0.490685 and recall ≈0.447837 on 225 validation images / 786 instances, evaluated at 960 px. V8.2 fixed-960 baseline ≈0.33122235597664507; V9.2 B ≈0.339883. Absolute improvement is ≈0.013178 mAP50–95 (1.3178 percentage points), not a held-out performance gain.

**Final V9.2 held-out test: NOT EVALUATED / no verified final metric in this repository.** Historical V6/V7 test exposure is recorded in V8.2, so later use of that test must be labeled *exposed*, not fresh blind testing. External/Aerial/GPS test, confidence calibration, precision-recall analysis on a new labeled set, throughput/FPS, and ONNX parity are unverified.

A user-provided screenshot shows **seven litter detections**, mean model confidence **70.8%**, and reported inference latency **2675 ms** for one local TACO image. This verifies a functional UI–API–checkpoint path in one session; it does **not** establish dataset accuracy or reliable speed, nor whether the image belonged to train/val/test.

| Claim | Evidence | Status | Risk |
|---|---|---|---|
| 1,500 / 4,784 / 60 | Notebook V9.2 audit cell output | Observed | Exact data version unknown |
| 1,050 / 225 / 225 split | Notebook frozen split output | Observed | Near-duplicate groups not exhaustively checked |
| 0.344401 val mAP | Notebook fixed960 ranking | Observed | Should never be called test accuracy |
| Local working AI inference | User screenshots + actual API implementation | Observed on 1 image | Not independently replicated |
| ONNX exported | Notebook's export output | Observed export | Runtime parity unknown |
| User's checkpoint integrity | No local model SHA provided | **UNVERIFIED** | Wrong model with same filename |
| Real GPS and hotspot data | Old registry explicitly says blocked | **ABSENT** | Geospatial overclaim |
| Rights to redistribute every image | Mixed source license metadata | **UNVERIFIED** | Copyright |
| Independent backup | No second-location hash or restore evidence | **UNVERIFIED** | Data loss |

To advance, archive evaluation JSON/CSV and checkpoint hashes, test precision/recall and false positives on labeled images, and establish truly independent external evaluation. Never optimize on a repeatedly exposed test partition. [Limitations](limitations.md) · [Experiments](experiments.md).
