from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import MODEL_PATH
from app.api.routes.prediction import router

app = FastAPI(title='LitterHotspot — Day 50 Research API', version='0.2.0', description='Inference-only API backed by the real V9.2 checkpoint.')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['http://127.0.0.1:5173', 'http://localhost:5173'],
    allow_credentials=False,
    allow_methods=['GET', 'POST'],
    allow_headers=['Content-Type'],
)
app.include_router(router)

@app.get('/health')
def health():
    return {'status': 'ok', 'checkpoint_available': MODEL_PATH.is_file(), 'model': 'V9.2 champion', 'api_version': '0.2.0', 'inference_verified': False}
