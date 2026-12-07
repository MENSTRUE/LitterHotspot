# LitterHotspot API

FastAPI foundation providing /health and /api/v1/predict.

Run:
  py -3.11 -m venv .venv
  .\.venv\Scripts\python.exe -m pip install -r requirements.txt
  .\.venv\Scripts\python.exe -m uvicorn app.main:app --reload

Run these commands from backend/. The prediction endpoint requires
a verified checkpoint at ../models/best.pt. Without a checkpoint,
prediction fails explicitly with 503 rather than fake detections.

This is a local research prototype; production deployment,
benchmarking, access controls and inference validation remain pending.