"""Read-only inference using the actual V9.2 checkpoint; no invented outputs."""
from __future__ import annotations
import io
import threading
from time import perf_counter
from PIL import Image, ImageOps, UnidentifiedImageError
from app.core.config import MODEL_PATH, ALLOWED_FORMATS, MAX_IMAGE_PIXELS

_model = None
_model_lock = threading.Lock()
_inference_lock = threading.Lock()

class InvalidImage(ValueError):
    pass

class ModelUnavailable(RuntimeError):
    pass


def get_model():
    global _model
    if _model is not None:
        return _model
    with _model_lock:
        if _model is None:
            if not MODEL_PATH.is_file():
                raise ModelUnavailable(f'Checkpoint V9.2 tidak ditemukan: {MODEL_PATH}')
            try:
                from ultralytics import YOLO
                _model = YOLO(str(MODEL_PATH))
            except Exception as exc:
                raise ModelUnavailable(f'Gagal membuka checkpoint V9.2: {type(exc).__name__}: {exc}') from exc
    return _model


def decode_image(raw: bytes) -> Image.Image:
    try:
        with Image.open(io.BytesIO(raw)) as img:
            if img.format not in ALLOWED_FORMATS:
                raise InvalidImage('Format gambar tidak didukung. Gunakan JPG, PNG, atau WebP.')
            if img.width * img.height > MAX_IMAGE_PIXELS:
                raise InvalidImage('Resolusi terlalu besar (maksimum 25 megapiksel).')
            img.load()
            oriented = ImageOps.exif_transpose(img)
            return oriented.convert('RGB')
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError, Image.DecompressionBombWarning) as exc:
        raise InvalidImage('File gambar tidak valid atau rusak.') from exc


def predict_image(raw: bytes, conf: float, imgsz: int):
    image = decode_image(raw)
    model = get_model()
    started = perf_counter()
    try:
        with _inference_lock:
            results = model.predict(source=image, conf=conf, imgsz=imgsz, verbose=False)
    except Exception as exc:
        raise ModelUnavailable(f'Inferensi gagal: {type(exc).__name__}: {exc}') from exc
    elapsed = round((perf_counter() - started) * 1000, 2)
    if not results:
        raise ModelUnavailable('Model tidak mengembalikan hasil inferensi.')
    result = results[0]
    raw_names = result.names
    names = {str(k): str(v) for k, v in (raw_names.items() if isinstance(raw_names, dict) else enumerate(raw_names))}
    detections = []
    for box in result.boxes:
        class_id = int(box.cls.item())
        coords = [round(float(x), 2) for x in box.xyxy[0].tolist()]
        detections.append({
            'class_id': class_id,
            'class_name': names.get(str(class_id), f'class_{class_id}'),
            'confidence': round(float(box.conf.item()), 6),
            'xyxy': coords,
        })
    detections.sort(key=lambda d: d['confidence'], reverse=True)
    return {
        'image': {'width': image.width, 'height': image.height},
        'model': MODEL_PATH.name,
        'model_class_names': names,
        'confidence_threshold': conf,
        'inference_ms': elapsed,
        'detections': detections,
        'count': len(detections),
        'warning': 'Prototype riset. Prediksi dapat salah; bukan sistem monitoring keselamatan.'
    }
