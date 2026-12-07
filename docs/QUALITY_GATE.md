# Documentation audit and quality gate — 2026-12-07

## Scope/source pin
- GitHub project: `https://github.com/MENSTRUE/LitterHotspot`, branch `main` as inspected; user's last push log includes commit `248c8b0`. **Full commit SHA was not independently pinned** for this documentation pass; before installing or publishing, record `git rev-parse HEAD`.
- Standard: [`MENSTRUE/documentation/prompts/MASTER_PROMPT_DOKUMENTASI.md`](https://github.com/MENSTRUE/documentation/blob/main/prompts/MASTER_PROMPT_DOKUMENTASI.md), read directly; separate user-uploaded extended 100 Days guidance was considered without replacing this canonical prompt.
- Audited repository tree, README/AGENTS/LICENSE, code entrypoints/config, API tests, dependency manifests, V8.2/V9.2 notebook source and embedded outputs, visual catalog, current markdown and user's recorded local screenshots/logs.
- Source datasets and local model binaries are **not** mounted in this GitHub checkout; their hashes, all training outputs from ZIPs and clean-machine re-execution remain unavailable.

## Quality matrix
| Gate | Result | Basis / next action |
|---|---|---|
| Repository tree inspected | **PASS** | GitHub recursive tree, no truncation |
| Actual code/APIs documented | **PASS** | FastAPI 0.2, React/Vite 0.2 and launch scripts read |
| Notebook source/output inspected | **PASS** | V8.2 and V9.2 notebook JSON cells, including embedded validation logs |
| Dataset owner/original link | **PASS** | TACO official GitHub + historical Zenodo reference |
| Kaggle dataset exact revision/ACL | **UNKNOWN** | Notebook mounted path known, version metadata not fetched |
| Dataset/model local SHA256 | **UNKNOWN** | Local archives/model not accessible; never invented |
| Validation vs test distinction | **PASS** | only validation @960 reported; test V9.2 not claimed |
| GPS hotspot ground truth | **FAIL/BLOCKED** | registry declares real GPS unavailable; synthetic CSV explicitly demo |
| One-image inference smoke evidence | **PASS (manual)** | user screenshots with 7 detections, mean confidence 70.8%, 2675ms |
| Automated true-model E2E regression | **UNKNOWN** | tests use a mocked model contract; no clean setup run in this pass |
| ONNX parity | **UNKNOWN** | export recorded, parity not run |
| Original dataset photo distribution rights | **UNKNOWN** | mixed None/CC/ODBL image metadata; review required |
| Project original code license | **FAIL/BLOCKED** | LICENSE is placeholder, no license selected |
| Independently verified backup | **UNKNOWN** | no separate location and hash restore proof |
| Link and image references in overlay | **PASS (static)** | local Markdown relative path checker against inspected repo tree + overlay |
| External URLs | **PARTIAL** | TACO GitHub/Zenodo/standard verified; Kaggle restricted or inaccessible via browse |
| ID/EN topic parity | **PASS (structure)** | counterpart documents for each technical subject; literal translation quality not separately peer-reviewed |
| Application source changed | **PASS (none)** | documentation-only patch |

## Historical mismatches corrected in new docs
- Old root README: `Training NOT STARTED`; contradicted by actual executed V9.2 notebook.
- Old model README: `models/best.pt`; current backend default is `models/v92/models/champion_best.pt`.
- `docs/id/app-v02.md` and `docs/en/app-v02.md` previously said real inference on user device was unverified; user's later screenshot now supplies one manual smoke test, not a full test suite.
- Old registry `GPS BLOCKED` remains valid. Do not imply location analysis exists.

## Unverified evidence needed for release
1. Full Git SHA and exact Kaggle dataset version, original annotation/image checksums.
2. SHA-256 of V8.2 and V9.2 `.pt`, `.onnx`, and source ZIP, matched to artifact manifest JSON.
3. Evidence of second backup tested on different medium, with restoration log.
4. Model input/output test on additional labeled images and external domain; full ONNX parity.
5. License/attribution assessment for each checked-in TACO image and each model upstream component; choose a project license.
6. Cross-machine Python 3.11 + Node installation, full backend tests and frontend build; CI and browser E2E.
7. A new independent held-out dataset if needed for genuine blind testing; do not treat V6/V7-exposed test as new blind evaluation.

## Document quality caveat
Documentation references observed outputs, not a rerun. ZIP patch deliberately excludes code, model binaries and raw datasets, does not delete earlier source documents, and does not push Git commits. The owner should review `git diff`, image rights and hash manifests before publication.
