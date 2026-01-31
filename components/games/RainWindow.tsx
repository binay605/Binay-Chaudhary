import React, { useRef, useEffect, useState } from 'react';

const RainWindow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fogRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const fog = fogRef.current;
    if (!canvas || !fog) return;
    const ctx = canvas.getContext('2d');
    const fctx = fog.getContext('2d');
    if (!ctx || !fctx) return;

    canvas.width = fog.width = window.innerWidth;
    canvas.height = fog.height = window.innerHeight - 64;

    // Draw foggy layer
    fctx.fillStyle = 'rgba(200, 210, 220, 0.9)';
    fctx.fillRect(0, 0, fog.width, fog.height);

    const drops: { x: number, y: number, r: number, vy: number }[] = [];
    for(let i=0; i<30; i++) drops.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 2 + Math.random() * 3,
      vy: 1 + Math.random() * 2
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      drops.forEach(d => {
        d.y += d.vy;
        if (d.y > canvas.height) d.y = -10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    const wipe = (e: any) => {
      const rect = fog.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      fctx.globalCompositeOperation = 'destination-out';
      fctx.beginPath();
      fctx.arc(x, y, 40, 0, Math.PI * 2);
      fctx.fill();
    };

    fog.addEventListener('mousemove', (e) => e.buttons === 1 && wipe(e));
    fog.addEventListener('touchmove', wipe);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <canvas ref={fogRef} className="absolute inset-0 w-full h-full cursor-crosshair opacity-80" />
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-white/40 font-bold uppercase tracking-widest text-xs">
        Trace the path of the rain.
      </div>
    </div>
  );
};

export default RainWindow;