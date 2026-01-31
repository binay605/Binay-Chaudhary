import React, { useRef, useEffect } from 'react';

const InkMarble: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const blobs: { x: number; y: number; r: number; color: string }[] = [];

    const animate = () => {
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blobs.forEach(b => {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.1)';
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: any) => {
      if (!e.buttons && !e.touches) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      // Distort blobs near cursor
      blobs.forEach(b => {
        const dx = mx - b.x;
        const dy = my - b.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq);
        if (dist < 100) {
          const force = (100 - dist) / 100;
          b.x -= dx * force * 0.1;
          b.y -= dy * force * 0.1;
        }
      });
    };

    const dropInk = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      const newR = 20 + Math.random() * 40;
      
      // Push existing blobs outwards
      blobs.forEach(b => {
        const dx = b.x - x;
        const dy = b.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < newR + b.r) {
           const angle = Math.atan2(dy, dx);
           b.x += Math.cos(angle) * (newR);
           b.y += Math.sin(angle) * (newR);
        }
      });

      blobs.push({
        x, y,
        r: newR,
        color: `hsla(${Math.random() * 360}, 10%, 20%, 0.8)`
      });
    };

    canvas.addEventListener('mousedown', dropInk);
    canvas.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('touchstart', dropInk);
    canvas.addEventListener('touchmove', handlePointerMove);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-stone-100 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-stone-400">
        <h2 className="text-xl font-bold uppercase tracking-widest">Suminagashi</h2>
        <p className="text-sm opacity-60 italic">Drop ink. Watch the rings displace the silence.</p>
      </div>
    </div>
  );
};

export default InkMarble;