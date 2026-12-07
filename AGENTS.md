# AGENTS.md — LitterHotspot operator / coding-agent contract

## Mission and source of truth
Develop honest, reproducible single-class `litter` detection. Prioritize, in order: **1. current executable source code; 2. checked-in notebook outputs and manifests; 3. actual external artifacts with hashes; 4. README and research docs; 5. ideas/roadmap.** Preserve Git history and original sources. The original `README.md` said training was NOT STARTED; that statement was stale after the V8.2/V9.2 notebooks were added.

## Fixed structure / invariants
Keep root `README.md`, `AGENTS.md`, `LICENSE`, `.env.example`, `notebooks/`, `models/`, `reports/`, `assets/`, `backend/`, `frontend/`, `docs/{id,en}/`, `scripts/`. No root `datasets/`. No empty fake application code. Do not delete or rewrite notebooks, checkpoints, experiment outputs, or legal files for docs-only tasks.

## Before / Now / Next
Before: TACO QA and frozen split. Now: V9.2 validation champion, local API/UI prototype. Next: artifact checksum, fresh-machine recovery, inference/ONNX QA, independent test, verified GPS field data.

## Data and reproducibility rules
- Original dataset is **TACO**; working Kaggle mirror is `loliwibu/litterhotspot-dataset`. Record exact Kaggle version and source licenses before redistribution.
- Retain the COCO source taxonomy of 60 classes, even though target model maps them to `0:litter`. Distinguish image counts, annotations and model detections.
- Reuse frozen 1,050/225/225 split and original identity/hashes. Treat previously exposed test as exposed, not a new blind test. No resizing/rebuilding that breaks EXIF-corrected bboxes without regression QA.
- Never invent training stats, `best.pt`, checksum, GPS, timestamps or predicted boxes. Never claim ONNX parity based only on graph export.

## Model registry and application
- Backend default: `models/v92/models/champion_best.pt`; override only via `LITTERHOTSPOT_MODEL_PATH`. Model is NOT in Git; require trusted artifact and hash.
- Real inference code: `backend/app/services/inference.py`; route: `backend/app/api/routes/prediction.py`; UI integration: `frontend/src/services/api.js` and `frontend/src/pages/App.jsx`.
- File upload: validate MIME, bytes, decoded format, pixel count and thresholds. Do not log or retain image content. Preserve local-only CORS until auth, network policy and rate limiting exist.
- Tests with mocked model only verify API contracts, not model correctness. Document manual smoke evidence separately.

## Documentation / images / security
- Indonesian and English docs must cover the same technical facts; check relative links and keep screenshots and training plots tied to actual files, not placeholders.
- The upstream TACO toolkit's MIT license does **not** grant blanket permission for all images; check source image-specific rights and the project's unresolved LICENSE.
- Do not add raw datasets, secrets, checkpoints, build artifacts, `node_modules`, `.venv`, or local backups to Git. Never run `git add .` without verifying staged files.

## Change workflow and Definition of Done
1. Audit current `git status`, source code, outputs, documentation, and the intended scope.
2. Make smallest file changes; for documentation tasks change only Markdown / documentation assets and preserve valid pre-existing details.
3. For code changes: run `python -m pytest tests -q` under backend env, `npm ci && npm run build` under frontend, and one real model smoke test where applicable. Report **not run** when not executed.
4. For research claims verify source artifact identity, split, evaluation mode, metric, and model SHA-256. A screenshot on one image is **not** a dataset metric.
5. Validate all local links and image paths. Inspect `git diff --check`, `git diff --stat`, `git status --short` before review.
6. Stage explicitly scoped paths; **commit/push only with explicit user permission**; provide professional commit message.

## Prohibitions
No faked tests, model performance, GPS telemetry, model-download URLs, fake images or deployment. No silent deletions, license replacements, checkpoint modifications, or test-to-validation leakage. No change of main app architecture for documentation convenience.
