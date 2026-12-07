# LitterHotspot web client

A lightweight React/Vite interface for uploading an image to the
local FastAPI prediction endpoint. It displays returned detections
or a real error state; it does not create demo detections.

Setup from frontend/:
  npm install
  npm run dev

Backend must run at http://127.0.0.1:8000.
This client has not been tested in the user's environment yet.
No production deployment is claimed.