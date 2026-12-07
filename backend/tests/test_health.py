from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_schema():
    response = client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert isinstance(body["checkpoint_available"], bool)

def test_reject_unsupported_file():
    response = client.post(
        "/api/v1/predict",
        files={"file": ("bad.txt", b"hello", "text/plain")}
    )
    assert response.status_code == 415