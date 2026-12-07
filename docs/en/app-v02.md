# LitterHotspot V0.2 — interactive application

## Status
React/Vite frontend and FastAPI backend are implemented as source code. Device-side integration and actual V9.2 checkpoint inference are not yet verified. The UI never generates mock detection results.

## Features
Click/drag-drop upload of JPG/PNG/WebP images (12 MB max), image preview, confidence slider 0.05–0.95, resolutions 640/960/1280, image-space bounding-box overlay, box visibility/color, detection table, measured model call latency, JSON/PNG export, loading/error states, and API/model readiness indicators.

## Run
From `backend/` create `.venv`, install `requirements.txt`, and run `python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`.
From `frontend/` run `npm install` then `npm run dev`. Open `http://127.0.0.1:5173`.

## Model
Default checkpoint: `models/v92/models/champion_best.pt`. Override with `LITTERHOTSPOT_MODEL_PATH`. Verify provenance and predictions before publishing accuracy claims.

## API
`GET /health`, `GET /api/v1/model`, and `POST /api/v1/predict?confidence=0.25&imgsz=960` with a multipart field `file`. XYXY coordinates use EXIF-normalized image pixel space.

## Limits
Validation mAP50–95 ~34.44% is not a held-out test result. Public production deployment, authentication, rate limiting, load testing, and real checkpoint inference validation are pending. Mocked API contract tests are not model accuracy evidence.
