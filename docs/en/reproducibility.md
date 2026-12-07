# Reproducibility: inference-only versus re-training

## Path A: run inference without training
Clone `https://github.com/MENSTRUE/LitterHotspot.git`, pin and record `git rev-parse HEAD`. Find the V9.2 research ZIP locally/on a verified backup or through the original Kaggle notebook version. Inspect and extract `models/champion_best.pt` into `models/v92/models/champion_best.pt`. Compare SHA-256 to the source bundle's `champion_model_sha.json` and do not treat filename as identity. Set up Python 3.11 `backend/.venv` and `pip install -r backend/requirements.txt`, then run API tests and serve uvicorn from `backend`. In `frontend` run `npm ci`, `npm run build`, `npm run dev`. Check GET health/model and POST one real photo, save response and environment. Do **not** train again to recover the application.

## Path B: reproduce experimental lineage
Pin the Kaggle dataset revision exactly (`loliwibu/litterhotspot-dataset`), verifying annotation hash and 1,500 image/4,784 annotation identity. Run `notebooks/imported/downloads/litterhotspot 82.ipynb` (V8.2 source/baseline) under suitable Kaggle GPU. For V9.2, attach the original `checkpoint-8-2-litterhotspot` input and execute `notebooks/imported/downloads/litterhotspot.ipynb`; check EXIF, frozen split SHA, label QA, seed 42. Train V9.2 A with AdamW LR 5e-5 @960 and B with LR 3e-5 @1280. Rank using **validation @960 for all** and retain test isolation/exposure warning. Export a model after selection and record PT/ONNX SHA-256, license and outputs.

**Version constraints:** Kaggle notebook output reports Python 3.13.16, PyTorch 2.11.0+cu130, Ultralytics 8.4.227, Tesla T4. Local backend uses Python 3.11 and a version-range requirements file; it does **not** guarantee numerically identical results on a different runtime. Frontend has a committed npm lockfile. Fully pinned training environments and external image rights are still gaps.

[Recovery runbook](recovery.md) · [Dataset source](dataset_provenance.md) · [Model card](model_card.md).
