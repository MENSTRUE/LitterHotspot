# Local application workflow

Use PowerShell from `D:\porto\100 day\day 50`. The installer creates timestamped backups of every overwritten file, does not modify research artifacts, and does not run git commands.

## Backend
```
cd backend
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m pytest tests -q
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Frontend (separate terminal)
```
cd frontend
npm install
npm run build
npm run dev
```

Never commit `.venv/`, `node_modules/`, `models/**/*.pt`, or raw dataset files. Real checkpoint must be tested before claiming model correctness.
