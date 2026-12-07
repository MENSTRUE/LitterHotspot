from fastapi import APIRouter, File, HTTPException, Query, UploadFile
from app.core.config import MODEL_PATH, MAX_UPLOAD_BYTES
from app.services.inference import decode_image, get_model, predict_image, InvalidImage, ModelUnavailable

router = APIRouter(prefix='/api/v1', tags=['inference'])

@router.get('/model')
def model_info():
    exists = MODEL_PATH.is_file()
    return {'available': exists, 'checkpoint': MODEL_PATH.name, 'source': 'local V9.2 artifact', 'verified_inference': False,
            'status': 'checkpoint-found-not-yet-validated' if exists else 'missing-checkpoint'}

@router.post('/predict')
async def predict(file: UploadFile = File(...), confidence: float = Query(default=0.25, ge=0.01, le=0.99), imgsz: int = Query(default=960, ge=320, le=1280)):
    if file.content_type not in ('image/jpeg', 'image/png', 'image/webp'):
        raise HTTPException(415, 'Pilih gambar JPEG, PNG, atau WebP.')
    try:
        raw = await file.read(MAX_UPLOAD_BYTES + 1)
    finally:
        await file.close()
    if len(raw) > MAX_UPLOAD_BYTES:
        raise HTTPException(413, 'Ukuran gambar maksimal 12 MB.')
    if not raw:
        raise HTTPException(422, 'Gambar kosong.')
    try:
        return predict_image(raw, confidence, imgsz)
    except InvalidImage as exc:
        raise HTTPException(422, str(exc)) from exc
    except ModelUnavailable as exc:
        raise HTTPException(503, str(exc)) from exc
