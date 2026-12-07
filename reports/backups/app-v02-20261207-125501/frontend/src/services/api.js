const API = "http://127.0.0.1:8000";

export async function predictImage(file, confidence) {
  const form = new FormData();
  form.append("file", file);
  const response = await fetch(
    `${API}/api/v1/predict?confidence=${encodeURIComponent(confidence)}`,
    { method: "POST", body: form }
  );
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof payload.detail === "string"
        ? payload.detail
        : `HTTP ${response.status}`
    );
  }
  return payload;
}