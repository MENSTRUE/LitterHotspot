import io
from pathlib import Path
from PIL import Image, UnidentifiedImageError
from ultralytics import YOLO

MODEL_PATH = Path(__file__).resolve().parents[3] / "models" / "best.pt"
_model = None

def get_model():
    global _model
    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            "Verified checkpoint missing at models/best.pt"
        )
    if _model is None:
        _model = YOLO(str(MODEL_PATH))
    return _model

def predict_bytes(content: bytes, confidence: float):
    try:
        image = Image.open(io.BytesIO(content))
        image.verify()
        image = Image.open(io.BytesIO(content)).convert("RGB")
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ValueError("Invalid or unreadable image") from exc

    if image.width * image.height > 30_000_000:
        raise ValueError("Image exceeds 30 megapixels")

    model = get_model()
    results = model.predict(
        source=image,
        conf=confidence,
        verbose=False
    )

    detections = []
    for result in results:
        names = result.names
        for box in result.boxes:
            cls = int(box.cls.item())
            detections.append({
                "class_id": cls,
                "class_name": str(names[cls]),
                "confidence": float(box.conf.item()),
                "xyxy": [float(v) for v in box.xyxy[0].tolist()]
            })

    return {
        "image": {"width": image.width, "height": image.height},
        "model": MODEL_PATH.name,
        "detections": detections,
        "count": len(detections)
    }