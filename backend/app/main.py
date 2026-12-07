from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.inference.detector import MODEL_PATH, predict_bytes

app = FastAPI(
    title="LitterHotspot Research API",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

MAX_BYTES = 10 * 1024 * 1024
ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}

@app.get("/health")
def health():
    return {
        "status": "ok",
        "checkpoint_available": MODEL_PATH.is_file(),
        "inference_verified": False
    }

@app.post("/api/v1/predict")
async def predict(
    file: UploadFile = File(...),
    confidence: float = 0.25
):
    if not 0.01 <= confidence <= 1.0:
        raise HTTPException(422, "confidence must be between 0.01 and 1.0")

    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(415, "Only JPEG, PNG and WebP are accepted")

    try:
        content = await file.read(MAX_BYTES + 1)
    finally:
        await file.close()

    if len(content) > MAX_BYTES:
        raise HTTPException(413, "Image exceeds 10 MB")

    try:
        return predict_bytes(content, confidence)
    except FileNotFoundError as exc:
        raise HTTPException(503, str(exc)) from exc
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc