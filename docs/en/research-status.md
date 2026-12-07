# LitterHotspot — Research Status

## Problem and scope
Day 50 of 100 Days of Projects investigates single-class litter
object detection from images, using the TACO dataset and YOLO.

## Dataset and provenance
The research dataset contains 1,500 TACO images and 4,784 source
object annotations across 60 original categories, mapped to one
research class: litter. The original annotation taxonomy must be
retained in audit records.

## Image orientation and annotation QA
The V8.2 preprocessing corrected EXIF orientation inconsistencies.
The recorded audit found 4,777 valid boxes and seven minor clipped
bounding boxes, with zero unresolved orientation mismatches.

## Frozen data split
Train: 1,050 images
Validation: 225 images
Test: 225 images

Do not move examples between splits after experiments.

## Experiments
- V8.2: earlier comparison baseline.
- V9.1: optimizer=auto overrode the intended optimizer settings.
- V9.2: AdamW with controlled learning rates; champion selected
  based on validation metrics.
- V10: planned inference-only SAHI comparison; not a verified
  completed benchmark.

V9.2 recorded validation COCO mAP50-95 of approximately 0.3444.
This is NOT held-out test mAP.

## Evaluation boundaries
Final held-out test metrics are not established in this document.
Do not report test precision, recall, mAP, or FPS without execution
evidence and a frozen evaluation protocol.

## Model artifacts
Retain Kaggle V8.2 and V9.2 artifact ZIPs separately.
Inspect their contents and hashes before selecting a checkpoint.
Do not claim ONNX parity before comparing real inference outputs.

## Deployment status
A local API and UI foundation may be provided by this repository.
Deployment and production validation are not established.

## Known limitations
Small objects, viewpoint changes, annotation consistency, domain
shift, and threshold choice may affect performance. TACO imagery
does not by itself establish drone-domain performance.

## Next verification steps
1. Inventory downloaded V8.2 and V9.2 artifact contents.
2. Verify checkpoint provenance and preprocessing assumptions.
3. Verify API inference against a real checkpoint.
4. Audit frontend/API integration.
5. Run held-out evaluation under a frozen protocol.