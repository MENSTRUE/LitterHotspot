# Dataset card — TACO merged litter class

| Property | Evidence-backed record |
|---|---|
| Origin | Pedro F. Proença / Pedro Simões, [TACO](https://github.com/pedropro/TACO) in COCO format |
| Working mirror | Kaggle `loliwibu/litterhotspot-dataset`; exact revision unknown |
| Observation units | Image and object-instance annotation, **not** GPS event |
| Counts | 1,500 images, 4,784 objects, 60 original categories |
| Target labels | Source COCO categories merged to YOLO detection `0:litter` |
| Frozen split | 1,050 training; 225 validation; 225 test |
| Box QA | 4,777 valid, 7 minor clips, 0 unresolved (V9.2 notebook) |
| EXIF handling | 575 non-default orientations, 560 raw-dimension mismatches reduced to 0 after transpose |
| ID conflicts | 2 collision groups kept visible in audit |
| License | Code toolkit MIT; image metadata None/CC/ODBL: individual rights need review |
| Location metadata | No verified genuine geographic field survey |
| Integrity | Dataset archive SHA-256 and exact Kaggle version not available in Git |

This dataset card does **not** authorize sharing all underlying photos. Do not merge splits, invent empty labels or use field-survey synthetic rows as GPS ground truth. Consider viewpoint, small-object and background bias. [Provenance](dataset_provenance.md) · [Methodology](methodology.md).
