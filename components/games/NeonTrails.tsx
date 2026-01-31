import React, { useRef, useEffect, useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const NeonTrails: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#22d3ee');
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.04)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const draw = (e: any) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

    // Harmonic draw sound
    if (Math.random() > 0.8) {
      playChime(400 + (rect.height - y), 'sine', 0.3, 0.05);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.shadowBlur = 20;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.shadowBlur = 0;
    lastPos.current = { x, y };
  };

  const start = (e: any) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    lastPos.current = { x, y };
    setIsDrawing(true);
    triggerHaptic(10);
    playChime(200, 'sine', 0.1, 0.1);
  };

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative game-transition-enter">
      <div className="absolute top-6 left-6 z-10 flex gap-3 bg-black/40 p-3 rounded-full backdrop-blur-xl border border-white/5">
        {['#22d3ee', '#818cf8', '#f472b6', '#fbbf24', '#4ade80'].map(c => (
          <button
            key={c}
            onClick={() => { setColor(c); playChime(600, 'sine', 0.1, 0.1); }}
            style={{ backgroundColor: c }}
            className={`w-10 h-10 rounded-full border-2 transition-all ${color === c ? 'border-white scale-125 shadow-[0_0_20px_rgba(255,255,255,0.4)]' : 'border-transparent opacity-40 hover:opacity-80'}`}
          />
        ))}
      </div>
      <canvas ref={canvasRef} onMouseDown={start} onMouseUp={() => setIsDrawing(false)} onMouseMove={draw} onTouchStart={start} onTouchEnd={() => setIsDrawing(false)} onTouchMove={draw} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-10 w-full text-center pointer-events-none text-cyan-400 font-black uppercase tracking-[1em] text-[10px] opacity-40">
        Trace the Luminescence
      </div>
    </div>
  );
};

export default NeonTrails;