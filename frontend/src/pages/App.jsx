import React, { useCallback, useEffect, useRef, useState } from 'react';
import DetectionCanvas from '../components/DetectionCanvas.jsx';
import { health, modelStatus, predict } from '../services/api.js';

const MAX = 12 * 1024 * 1024;
const TYPES = ['image/jpeg','image/png','image/webp'];
function download(content, name, type='application/json') {
  const blob = content instanceof Blob ? content : new Blob([content], {type});
  const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url;a.download=name;a.click();
  window.setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function cardValue(v) { return v === null || v === undefined ? '—' : v; }

export default function App() {
  const [file,setFile]=useState(null);
  const [preview,setPreview]=useState('');
  const [result,setResult]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const [confidence,setConfidence]=useState(0.25);
  const [imgsz,setImgsz]=useState(960);
  const [boxes,setBoxes]=useState(true);
  const [color,setColor]=useState('#b6f08e');
  const [dragging,setDragging]=useState(false);
  const [status,setStatus]=useState({api:null,model:null});
  const fileRef=useRef(null);
  const canvasRef=useRef(null);
  const controller=useRef(null);

  useEffect(()=>{
    let live=true; const ac=new AbortController();
    Promise.allSettled([health(ac.signal),modelStatus(ac.signal)]).then(([a,m])=>{
      if(live) setStatus({api:a.status==='fulfilled'?a.value:null, model:m.status==='fulfilled'?m.value:null});
    });
    return ()=>{live=false;ac.abort();};
  },[]);
  useEffect(()=>{
    if(!file){setPreview('');return;}
    const url=URL.createObjectURL(file);setPreview(url);
    return ()=>URL.revokeObjectURL(url);
  },[file]);
  useEffect(()=>()=>controller.current?.abort(),[]);

  function choose(f){
    controller.current?.abort();setBusy(false);setError('');setResult(null);canvasRef.current=null;
    if(!f){setFile(null);return;}
    if(!TYPES.includes(f.type)){setError('Format tidak didukung. Gunakan JPG, PNG, atau WebP.');return;}
    if(f.size>MAX){setError('Ukuran file maksimal 12 MB.');return;}
    setFile(f);
  }
  async function analyze(){
    if(!file||busy)return;
    controller.current?.abort();const ac=new AbortController();controller.current=ac;
    setBusy(true);setError('');setResult(null);
    try {const r=await predict(file,confidence,imgsz,ac.signal);if(!ac.signal.aborted)setResult(r);}
    catch(e){if(e.name!=='AbortError')setError(e.message||'Inferensi gagal.');}
    finally {if(!ac.signal.aborted)setBusy(false);}
  }
  function reset(){controller.current?.abort();controller.current=null;setBusy(false);setFile(null);setResult(null);setError('');if(fileRef.current)fileRef.current.value='';}
  function exportJson(){if(result)download(JSON.stringify({experiment:'Day 50 LitterHotspot',source_file:file?.name,generated_at:new Date().toISOString(),...result},null,2),'litterhotspot-predictions.json');}
  function exportImage(){const c=canvasRef.current;if(!c)return; c.toBlob(blob=>{if(blob)download(blob,'litterhotspot-annotated.png','image/png');},'image/png');}
  const total=result?.count??null;
  const avg=result?.detections?.length ? (result.detections.reduce((s,d)=>s+d.confidence,0)/result.detections.length*100).toFixed(1)+'%' : (result?'0%':'—');
  const classes=result ? Object.entries(result.detections.reduce((out,d)=>(out[d.class_name]=(out[d.class_name]||0)+1,out),{})) : [];
  const ready=status.api && status.model?.available;
  const canvasReady=useCallback(c=>{canvasRef.current=c;},[]);

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">LH<span>•</span></div><div><strong>LitterHotspot</strong><small>RESEARCH CONSOLE</small></div></div>
      <div className="sidebar-label">WORKSPACE</div><nav><a className="nav-active" href="#workspace">◉ <span>Detection Studio</span></a><a href="#results">▥ <span>Results</span></a><a href="#method">◎ <span>Research Notes</span></a></nav>
      <div className="side-bottom"><div className="side-identity"><span className="pulse"/> DAY 50 OF 100</div><p>YOLO · TACO · V9.2</p><small>Validation mAP50–95 ≈ 34.44%<br/>Not a held-out test metric.</small></div>
    </aside>
    <main className="main" id="workspace">
      <header className="topbar"><div className="breadcrumb">PORTFOLIO <span>/</span> COMPUTER VISION <span>/</span> <b>LITTERHOTSPOT</b></div><div className="top-right"><span className="env">LOCAL INFERENCE</span><span className={`status-chip ${ready?'ok':'warn'}`}><span className="status-dot"/>{ready?'Model available':status.api?'Checkpoint missing':'API offline'}</span></div></header>
      <div className="content">
        <div className="page-title"><div><div className="eyebrow"><span className="eyebrow-line"/> EXPERIMENT WORKSPACE <span className="version">V9.2 CHAMPION</span></div><h1>Detect the unseen<span>.</span></h1><p>Unggah citra, jalankan model YOLO asli, dan telaah setiap deteksi secara interaktif.</p></div><div className="title-aside"><span>01 / 03</span><small>IMAGE ANALYSIS</small></div></div>
        <div className="status-row"><div><span className="mini-dot"/> API <strong>{status.api?'CONNECTED':'DISCONNECTED'}</strong></div><div>CHECKPOINT <strong>{status.model?.available?'AVAILABLE':'NOT READY'}</strong></div><div>ENGINE <strong>ULTRALYTICS YOLO</strong></div></div>
        <div className="dashboard">
          <section className="panel upload-panel"><div className="panel-heading"><div><span className="step">01</span><h2>Input image</h2></div><span className="subtle">JPG / PNG / WEBP</span></div>
            <div className={`dropzone ${dragging?'dragging':''} ${preview?'has-image':''}`} role="button" tabIndex={0} aria-label="Pilih atau jatuhkan gambar" onKeyDown={e=>{if(e.key==='Enter'||e.key===' ')fileRef.current?.click();}} onDragOver={e=>{e.preventDefault();setDragging(true);}} onDragLeave={()=>setDragging(false)} onDrop={e=>{e.preventDefault();setDragging(false);choose(e.dataTransfer.files?.[0]);}} onClick={()=>fileRef.current?.click()}>
              {preview?<img src={preview} alt="Pratinjau gambar dipilih"/>:<><div className="drop-icon">⇧</div><strong>Drop your image here</strong><span>or click to browse files</span><small>Maximum file size 12 MB</small></>}
            </div>
            <input ref={fileRef} type="file" className="sr-only" accept="image/jpeg,image/png,image/webp" onChange={e=>choose(e.target.files?.[0])}/>
            {file&&<div className="file-row"><span>◧</span><div><strong title={file.name}>{file.name}</strong><small>{(file.size/1024/1024).toFixed(2)} MB</small></div><button type="button" className="text-button" onClick={reset}>Remove</button></div>}
            <div className="controls"><div className="setting-head"><label htmlFor="confidence">Confidence threshold</label><span>{Math.round(confidence*100)}%</span></div><input id="confidence" type="range" min="0.05" max="0.95" step="0.05" value={confidence} onChange={e=>setConfidence(Number(e.target.value))}/><div className="range-labels"><small>Sensitive</small><small>Conservative</small></div>
              <div className="setting-head image-size"><label htmlFor="imgsz">Inference resolution</label><select id="imgsz" value={imgsz} onChange={e=>setImgsz(Number(e.target.value))}><option value={640}>640 px · Fast</option><option value={960}>960 px · Research</option><option value={1280}>1280 px · Detail</option></select></div>
              <button type="button" className="run-button" disabled={!file||busy} onClick={analyze}>{busy?<><span className="spinner"/> Running inference…</>:<>✦ Analyze image <span>↗</span></>}</button>
              {busy&&<button type="button" className="text-button cancel" onClick={()=>{controller.current?.abort();setBusy(false);}}>Cancel request</button>}
            </div>
          </section>
          <section className="panel preview-panel"><div className="panel-heading"><div><span className="step">02</span><h2>Visual inspection</h2></div><div className="toggle-area"><label className="switch-label"><input type="checkbox" checked={boxes} onChange={e=>setBoxes(e.target.checked)} /> Boxes</label><input aria-label="Bounding box color" type="color" value={color} onChange={e=>setColor(e.target.value)}/></div></div>
            <div className="preview-stage">{preview?<DetectionCanvas src={preview} result={result} boxes={boxes} color={color} onCanvasReady={canvasReady}/>:<div className="empty-preview"><div className="grid-icon">⌗</div><strong>Your analysis will appear here</strong><span>Upload an image to begin</span></div>}</div><div className="preview-footer"><span>{result?`Processed ${result.image.width} × ${result.image.height} px`:'AWAITING INPUT'}</span><span>{result?`${result.detections.length} boxes rendered`:'ANNOTATION VIEWER'}</span></div>
          </section>
        </div>
        {error&&<div className="error-banner" role="alert"><strong>⚠ Analysis unavailable</strong><span>{error}</span><button onClick={()=>setError('')}>Dismiss</button></div>}
        <section id="results" className="results-section"><div className="section-heading"><div><span className="step">03</span><h2>Detection results</h2></div><div className="result-actions"><button onClick={exportJson} disabled={!result}>↓ Export JSON</button><button onClick={exportImage} disabled={!result||!canvasRef.current}>↓ Export PNG</button></div></div>
          <div className="metrics"><div className="metric"><small>OBJECTS DETECTED</small><strong>{cardValue(total)}</strong><span>In the current image</span></div><div className="metric"><small>MEAN CONFIDENCE</small><strong>{avg}</strong><span>Across detections</span></div><div className="metric"><small>INFERENCE LATENCY</small><strong>{result?`${Math.round(result.inference_ms)} ms`:'—'}</strong><span>Model execution only</span></div><div className="metric"><small>CLASSES FOUND</small><strong>{result?classes.length:'—'}</strong><span>{result?classes.map(([n])=>n).join(', ')||'None':'No result yet'}</span></div></div>
          <div className="data-table"><div className="table-head"><strong>Detection log</strong><span>{result?`${result.detections.length} records`:'No data'}</span></div><div className="table-scroll"><table><thead><tr><th>INDEX</th><th>CLASS</th><th>CONFIDENCE</th><th>BOUNDING BOX (XYXY)</th></tr></thead><tbody>{!result||!result.detections.length?<tr><td colSpan="4" className="table-empty">{result?'No detections above the current threshold.':'Run inference to inspect the detection log.'}</td></tr>:result.detections.map((d,i)=><tr key={`${i}-${d.xyxy.join('-')}`}><td>#{String(i+1).padStart(3,'0')}</td><td><span className="class-tag">{d.class_name}</span></td><td><div className="confidence-cell"><span>{(d.confidence*100).toFixed(1)}%</span><i style={{width:`${d.confidence*100}%`}}/></div></td><td className="coords">[{d.xyxy.map(n=>Math.round(n)).join(', ')}]</td></tr>)}</tbody></table></div></div>
        </section>
        <section id="method" className="method-section"><div><div className="eyebrow">RESEARCH INTEGRITY</div><h2>Results you can trace.</h2><p>Inference menggunakan checkpoint lokal V9.2 yang dipasang pada backend. Tidak ada hasil dummy atau metrik test yang dibuat-buat. Performa pada gambar baru bisa berbeda dari validasi TACO.</p></div><div className="method-stamp">RESEARCH<br/>PROTOTYPE <span>↗</span></div></section>
        <footer><span>© LITTERHOTSPOT · DAY 50 / 100 DAYS OF PROJECTS</span><span>REAL MODEL · REAL INFERENCE · HONEST EVALUATION</span></footer>
      </div>
    </main>
  </div>;
}
