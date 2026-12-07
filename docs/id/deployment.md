# Instalasi, run dan batas deployment

**Mode yang didukung:** research prototype localhost Windows. Belum ada image Docker terverifikasi, autentikasi, TLS, rate limit, observability maupun deployment publik. Jangan expose port 8000 ke internet.

## Backend — terminal PowerShell 1
```powershell
Set-Location 'D:\porto\100 day\day 50'
# Jika proyek hasil clone ada di lokasi lain, gunakan path clone itu.
py -3.11 -m venv backend\.venv
& .\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Push-Location backend
& .\.venv\Scripts\python.exe -m pytest tests -q
& .\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```
Biarkan terminal ini aktif; `Pop-Location` hanya setelah server dihentikan. Checkpoint harus berada di `models/v92/models/champion_best.pt` atau set `LITTERHOTSPOT_MODEL_PATH` sebelum menjalankan server.

## Frontend — terminal PowerShell 2
```powershell
Set-Location 'D:\porto\100 day\day 50\frontend'
npm ci
npm run build
npm run dev
```
Buka UI `http://127.0.0.1:5173/` dan docs backend `http://127.0.0.1:8000/docs`.

## Health vs readiness
`GET /health` mengembalikan `checkpoint_available`; field `inference_verified` dalam kode bernilai `false` statis. `GET /api/v1/model` juga hanya mengecek file existence. **Hanya POST inferensi valid** membuktikan model bisa dimuat. Backend `MODEL_PATH` menunjuk path file, bukan registri remote.

## Variabel lingkungan dan keamanan
`LITTERHOTSPOT_MODEL_PATH` (backend) dan `VITE_API_URL` (frontend; default `http://127.0.0.1:8000`). File `.env` tidak boleh di-commit; contoh `.env.example` aman. Upload maksimum 12 MB; image 25 MP; format JPG, PNG, WEBP. CORS allowlist lokal. Jangan menjalankan Uvicorn `--reload` di environment produksi. Uji limit memori, parallelism, validasi dan privasi sebelum akses publik.

## Uji respons nyata
```powershell
Invoke-RestMethod http://127.0.0.1:8000/health
Invoke-RestMethod http://127.0.0.1:8000/api/v1/model
curl.exe -f -X POST -F 'file=@assets/examples/day50_taco_real_sample.jpg' 'http://127.0.0.1:8000/api/v1/predict?confidence=0.25&imgsz=960'
```
Jalankan `curl.exe` dari root repository pada terminal ketiga. Jika port digunakan aplikasi lain, sesuaikan CORS frontend dan API URL **dengan perubahan kode yang diaudit**, bukan sekadar mengubah teks dokumentasi.
