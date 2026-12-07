import React, { useEffect, useRef } from 'react';

export default function DetectionCanvas({ src, result, boxes, color, onCanvasReady }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !src) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      const ctx = canvas.getContext('2d');
      const width = result?.image?.width || img.naturalWidth;
      const height = result?.image?.height || img.naturalHeight;
      canvas.width = width; canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      if (boxes && result) {
        const scale = Math.max(1, width / 950);
        result.detections.forEach((d, i) => {
          const [x1,y1,x2,y2] = d.xyxy;
          ctx.strokeStyle = color; ctx.lineWidth = Math.max(2, 3*scale);
          ctx.strokeRect(x1,y1,x2-x1,y2-y1);
          ctx.font = `${Math.max(12, 14*scale)}px system-ui`;
          const text = `${i+1} · ${d.class_name} ${Math.round(d.confidence*100)}%`;
          const w = Math.min(ctx.measureText(text).width + 16*scale, width);
          const h = 24*scale, top = y1 >= h ? y1-h : y1;
          ctx.fillStyle = color; ctx.fillRect(x1,top,w,h);
          ctx.fillStyle = '#092018'; ctx.fillText(text, x1+6*scale, top+17*scale, w-6*scale);
        });
      }
      onCanvasReady?.(canvas);
    };
    img.src = src;
    return () => { cancelled = true; img.onload = null; };
  }, [src,result,boxes,color,onCanvasReady]);
  return <canvas ref={ref} className="preview-canvas" aria-label="Pratinjau gambar dan bounding box hasil inferensi" />;
}
