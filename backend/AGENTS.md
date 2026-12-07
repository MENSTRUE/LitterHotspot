# Backend engineering rules

Maintain the repository's fixed root structure.
Do not replace model inference with mock results.
Accept only supported image content types with size limits.
Report missing or incompatible checkpoints explicitly.
Do not log full uploaded images or sensitive filenames.
Before marking work verified, test /health and /api/v1/predict
using a real checkpoint and record the observed response.
Never change research metrics based on application predictions.