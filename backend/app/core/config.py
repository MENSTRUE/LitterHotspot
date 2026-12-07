from pathlib import Path
import os

PROJECT_ROOT = Path(__file__).resolve().parents[3]
DEFAULT_MODEL = PROJECT_ROOT / 'models' / 'v92' / 'models' / 'champion_best.pt'
MODEL_PATH = Path(os.environ.get('LITTERHOTSPOT_MODEL_PATH', str(DEFAULT_MODEL))).expanduser()
MAX_UPLOAD_BYTES = 12 * 1024 * 1024
MAX_IMAGE_PIXELS = 25_000_000
ALLOWED_FORMATS = {'JPEG', 'PNG', 'WEBP'}
