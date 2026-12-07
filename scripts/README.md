# Scripts — PowerShell launchers and reproducibility safeguards

**Existing scripts:** `Start-Backend.ps1` and `Start-Frontend.ps1`, plus `README-application.md`. The scripts are part of the **current application**, not a production deployer.

- `Start-Backend.ps1`: resolves project from `$PSScriptRoot`, enters `backend`, creates Python 3.11 `.venv` if missing, runs `pip install -r requirements.txt` **on every invocation**, executes `pytest tests -q`, then serves Uvicorn `127.0.0.1:8000` with `--reload`.
- `Start-Frontend.ps1`: enters `frontend`, runs `npm install` **on every invocation**, builds via `npm run build`, then `npm run dev` (Vite `127.0.0.1:5173`). npm can report `EPERM` with overlapping processes. For clean recovery prefer `npm ci` from lockfile.

Quick commands from project root on separate terminals:
```powershell
& '.\scripts\Start-Backend.ps1'
& '.\scripts\Start-Frontend.ps1'
```

**Safety:** scripts do not download TACO or checkpoints, do not manage backups or production environments. Do not automate dataset or model deletion. For controlled installation, direct manual commands, model checksum, testing and disaster recovery see [deployment](../docs/id/deployment.md), [reproducibility](../docs/id/reproducibility.md), [recovery](../docs/id/recovery.md).
