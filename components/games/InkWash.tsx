
import React, { useRef, useEffect } from 'react';

const InkWash: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const blobs: any[] = [];

    const animate = () => {
      blobs.forEach(b => {
        b.r += 0.5;
        b.opacity -= 0.002;
        
        if (b.opacity > 0) {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(30, 41, 59, ${b.opacity * 0.05})`;
          ctx.fill();
        }
      });
      requestAnimationFrame(animate);
    };

    const drop = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
      
      blobs.push({ x, y, r: 5, opacity: 0.8 });
    };

    canvas.addEventListener('mousedown', drop);
    canvas.addEventListener('touchstart', drop);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-8 w-full text-center pointer-events-none">
        <h3 className="text-slate-400 font-bold italic">Ink into Stillness</h3>
      </div>
    </div>
  );
};

export default InkWash;
