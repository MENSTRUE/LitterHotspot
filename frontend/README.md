# LitterHotspot React frontend

Interactive image analysis console backed by the real FastAPI `/api/v1/predict` endpoint. Upload JPEG/PNG/WebP (up to 12 MB), adjust confidence and YOLO inference resolution, show EXIF-aware bounding boxes, inspect model confidence, toggle/choose overlay color, export actual JSON or annotated PNG, inspect live API status. No demo or fabricated detections.

Run `npm install`, `npm run build`, `npm run dev`; open http://127.0.0.1:5173. Start backend on http://127.0.0.1:8000. Define `VITE_API_URL` in local `.env` if needed. The UI is research-only and needs live-device integration testing.
