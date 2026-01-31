import React, { useRef, useEffect, useState } from 'react';

const IceShaper: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isChiseling, setIsChiseling] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Background
    ctx.fillStyle = '#0891b2';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ice Block
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#e0f2fe');
    grad.addColorStop(1, '#7dd3fc');
    ctx.fillStyle = grad;
    
    const margin = 100;
    ctx.fillRect(margin, margin, canvas.width - margin * 2, canvas.height - margin * 2);

    // Some texture
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    for(let i=0; i<30; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random()*canvas.width, Math.random()*canvas.height);
      ctx.lineTo(Math.random()*canvas.width, Math.random()*canvas.height);
      ctx.stroke();
    }
  }, []);

  const chisel = (e: any) => {
    if (!isChiseling) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  };

  return (
    <div className="h-full w-full bg-cyan-600 overflow-hidden relative">
      <canvas
        ref={canvasRef}
        onMouseDown={() => setIsChiseling(true)}
        onMouseUp={() => setIsChiseling(false)}
        onMouseMove={chisel}
        onTouchStart={() => setIsChiseling(true)}
        onTouchEnd={() => setIsChiseling(false)}
        onTouchMove={chisel}
        className="w-full h-full cursor-pointer"
      />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-white/40 text-4xl font-black uppercase tracking-tighter">Sculpt</h2>
        <p className="text-cyan-100/30 text-xs mt-2 font-bold uppercase tracking-widest">Carve the silence.</p>
      </div>
    </div>
  );
};

export default IceShaper;