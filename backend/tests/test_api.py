import io
from PIL import Image
from fastapi.testclient import TestClient
from app.main import app
from app.api.routes import prediction as routes

client = TestClient(app)

def test_health():
    r = client.get('/health')
    assert r.status_code == 200
    assert r.json()['status'] == 'ok'

def test_model_status():
    r = client.get('/api/v1/model')
    assert r.status_code == 200
    assert isinstance(r.json()['available'], bool)

def test_reject_nonimage():
    r = client.post('/api/v1/predict', files={'file': ('x.txt', b'hello', 'text/plain')})
    assert r.status_code == 415

def test_reject_invalid_image_bytes():
    r = client.post('/api/v1/predict', files={'file': ('x.jpg', b'not-an-image', 'image/jpeg')})
    assert r.status_code == 422

def test_reject_invalid_confidence():
    r = client.post('/api/v1/predict?confidence=2', files={'file': ('x.jpg', b'bad', 'image/jpeg')})
    assert r.status_code == 422

def test_real_request_contract_with_mocked_model(monkeypatch):
    # API contract test, not a claim of real checkpoint accuracy.
    def fake_predict(raw, conf, imgsz):
        assert len(raw) > 0
        assert conf == 0.3 and imgsz == 640
        return {'image': {'width': 32, 'height': 16}, 'model': 'mock-only', 'model_class_names': {'0':'litter'},
                'confidence_threshold':conf, 'inference_ms':1.0, 'detections':[{'class_id':0,'class_name':'litter','confidence':0.9,'xyxy':[2,2,20,12]}],
                'count':1,'warning':None}
    monkeypatch.setattr(routes, 'predict_image', fake_predict)
    img = Image.new('RGB', (32,16), color='white')
    buf = io.BytesIO(); img.save(buf, format='PNG')
    r = client.post('/api/v1/predict?confidence=0.3&imgsz=640', files={'file': ('image.png', buf.getvalue(), 'image/png')})
    assert r.status_code == 200
    assert r.json()['detections'][0]['class_name'] == 'litter'
