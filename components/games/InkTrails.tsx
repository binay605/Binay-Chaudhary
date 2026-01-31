import React, { useRef, useEffect, useState } from 'react';

const InkTrails: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Background Parchment
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const draw = (e: any) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

    const dx = x - lastPos.current.x;
    const dy = y - lastPos.current.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    const speed = Math.max(1, Math.min(20, dist));

    ctx.strokeStyle = '#0f172a';
    ctx.lineCap = 'round';
    ctx.lineWidth = 30 / speed; // Variable width based on speed
    
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    // Bleed effect
    if (Math.random() > 0.8) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
      ctx.beginPath();
      ctx.arc(x, y, 10 + Math.random() * 20, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPos.current = { x, y };
  };

  const start = (e: any) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    lastPos.current = { x, y };
    setIsDrawing(true);
  };

  return (
    <div className="h-full w-full bg-slate-100 overflow-hidden relative">
      <canvas
        ref={canvasRef}
        onMouseDown={start}
        onMouseUp={() => setIsDrawing(false)}
        onMouseMove={draw}
        onTouchStart={start}
        onTouchEnd={() => setIsDrawing(false)}
        onTouchMove={draw}
        className="w-full h-full cursor-crosshair"
      />
      <div className="absolute top-4 right-4">
        <button 
          onClick={() => {
            const ctx = canvasRef.current?.getContext('2d');
            ctx?.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
            if (ctx) {
              ctx.fillStyle = '#f8fafc';
              ctx.fillRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
            }
          }}
          className="bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full text-slate-600 font-bold text-xs"
        >
          CLEAR PAPER
        </button>
      </div>
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-slate-400 font-medium">
        Swift strokes, thin lines. Slow strokes, heavy flow.
      </div>
    </div>
  );
};

export default InkTrails;