# Model artifacts

Store verified small checkpoints and metadata here only when
distribution is permitted. Large binary checkpoints should use
release assets or another appropriate artifact store.

Candidate research champion: V9.2, chosen on validation data.
Validation mAP50-95: approximately 0.3444.
Held-out test: not yet verified in this repository.

For local API inference, place a verified Ultralytics-compatible
checkpoint at models/best.pt. Verify class mapping and inference
results before publication. Model binaries are excluded from Git
by the project-specific ignore rules.