# Troubleshooting — Windows, Git, model and browser

| Symptom | Likely cause | Diagnosis and safe action |
|---|---|---|
| `npm EPERM` inside `node_modules` | locked directories / overlapping node processes | Stop other Vite/npm installs, then retry `npm ci` after confirming locks cleared; don't delete blindly |
| npm `SIGINT` | interruption | Inspect npm last log, reinstall until exit code 0 |
| pip operation cancelled | incomplete Python dependencies | Re-run pip install; validate with `python -m pip check` |
| `ModuleNotFoundError: app` | wrong uvicorn working directory | Run `python -m uvicorn app.main:app` **from `backend/`** |
| UI says `API offline` | backend stopped or API URL mismatch | `Invoke-RestMethod http://127.0.0.1:8000/health`, review `VITE_API_URL` |
| Checkpoint available but POST returns 503 | file exists but failed to load or infer | Inspect backend log; verify trusted V9.2 `.pt` hash and compatible Ultralytics |
| 415/413/422 | unsupported MIME, >12 MiB, corrupt/>25MP image, bad parameters | use JPEG/PNG/WebP, supported confidence/imgsz, inspect response detail |
| No boxes | model miss/domain mismatch/confidence threshold | test lower confidence and inspect truth; don't invent expected detections |
| `git add .` stages dependencies | ignore rules were not applied early | `git restore --staged :/` then explicitly stage docs; untrack old generated files with `git rm --cached` only after inspection |
| Selected sample is histogram | script grabbed `plots/` image | choose recorded real `assets/examples/day50_taco_real_sample.jpg` |
| Dataset or checkpoint output differs | Kaggle version/hashes mismatch | recover matching artifact version, frozen split and recorded model hash |

For a report, record project commit SHA, local Python/Node versions, checkpoint SHA-256, endpoint/status, and relevant error lines **without secrets or private image data**. [Deployment](deployment.md) · [Recovery](recovery.md).
