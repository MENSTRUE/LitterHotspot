import React, { useState } from "react";
import { predictImage } from "../services/api.js";

export default function App() {
  const [file, setFile] = useState(null);
  const [confidence, setConfidence] = useState(0.25);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(event) {
    event.preventDefault();
    if (!file) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      setResult(await predictImage(file, confidence));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <p className="eyebrow">100 DAYS OF PROJECTS / DAY 50</p>
      <h1>LitterHotspot</h1>
      <p>Research image-based litter detection with a verified YOLO checkpoint.</p>
      <form onSubmit={run}>
        <label htmlFor="image">Image (JPEG, PNG, WebP; maximum 10 MB)</label>
        <input
          id="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={e => {
            setFile(e.target.files?.[0] || null);
            setResult(null);
          }}
        />
        <label htmlFor="confidence">Confidence: {confidence.toFixed(2)}</label>
        <input
          id="confidence"
          type="range"
          min="0.05" max="0.95" step="0.05"
          value={confidence}
          onChange={e => setConfidence(Number(e.target.value))}
        />
        <button disabled={!file || busy}>
          {busy ? "Running inference..." : "Analyze image"}
        </button>
      </form>
      {error && <p role="alert" className="error">{error}</p>}
      {result && (
        <section aria-live="polite">
          <h2>Detections: {result.count}</h2>
          <p>Image: {result.image.width} × {result.image.height}</p>
          <ul>
            {result.detections.map((item, i) => (
              <li key={i}>
                {item.class_name} — {(item.confidence * 100).toFixed(1)}%
              </li>
            ))}
          </ul>
          <details>
            <summary>Raw inference response</summary>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </details>
        </section>
      )}
      <footer>Research prototype • Held-out metrics not yet verified</footer>
    </main>
  );
}