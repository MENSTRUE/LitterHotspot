const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
async function parse(resp) {
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) {
    const msg = Array.isArray(data.detail) ? data.detail.map(d => d.msg).join(', ') : data.detail;
    throw new Error(msg || `HTTP ${resp.status}`);
  }
  return data;
}
export async function health(signal) { return parse(await fetch(`${API}/health`, { signal })); }
export async function modelStatus(signal) { return parse(await fetch(`${API}/api/v1/model`, { signal })); }
export async function predict(file, confidence, imgsz, signal) {
  const fd = new FormData(); fd.append('file', file, file.name);
  return parse(await fetch(`${API}/api/v1/predict?confidence=${encodeURIComponent(confidence)}&imgsz=${encodeURIComponent(imgsz)}`, { method:'POST', body:fd, signal }));
}
