# LitterHotspot FastAPI backend

A modular local research API loading the actual V9.2 Ultralytics checkpoint at `models/v92/models/champion_best.pt`. The API offers `/health`, `/api/v1/model`, `/api/v1/predict`; it does not persist uploads. It enforces MIME and decoded format, upload size, image pixel limit, confidence and inference size bounds. `/health` reports file presence, not model validation. Missing or broken model returns HTTP 503 rather than mock predictions. Concurrent inference is serialized in-process.

From `backend/` install requirements in a Python 3.11 virtual environment and launch with `python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000`. `pytest tests -q` exercises health, validation, and a mocked model API contract. Perform separate real-checkpoint inference and document its actual results.

This is a local research prototype, not a public production service. Authentication, quotas, and deployment-hardening are future work.
