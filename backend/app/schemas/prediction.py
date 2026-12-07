from pydantic import BaseModel, Field

class Detection(BaseModel):
    class_id: int
    class_name: str
    confidence: float = Field(ge=0, le=1)
    xyxy: list[float] = Field(min_length=4, max_length=4)

class PredictionResponse(BaseModel):
    image: dict[str, int]
    model: str
    model_class_names: dict[str, str]
    confidence_threshold: float
    inference_ms: float
    detections: list[Detection]
    count: int
    warning: str | None = None
