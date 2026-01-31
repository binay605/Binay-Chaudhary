import React, { useRef, useEffect } from 'react';

const FrostGrow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;
    ctx.fillStyle = '#0c4a6e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const drawFrost = (x: number, y: number, angle: number, len: number, depth: number) => {
      if (depth <= 0 || len < 2) return;

      const nx = x + Math.cos(angle) * len;
      const ny = y + Math.sin(angle) * len;

      ctx.strokeStyle = `rgba(224, 242, 254, ${depth * 0.15})`;
      ctx.lineWidth = depth * 0.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      const delay = 10;
      setTimeout(() => {
        drawFrost(nx, ny, angle - 0.5 + Math.random(), len * 0.8, depth - 1);
        drawFrost(nx, ny, angle + 0.5 - Math.random(), len * 0.8, depth - 1);
      }, delay);
    };

    const startFrost = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      for(let i=0; i<6; i++) {
        drawFrost(x, y, (i * Math.PI * 2) / 6, 30, 8);
      }
    };

    canvas.addEventListener('mousedown', startFrost);
    canvas.addEventListener('touchstart', startFrost);
    return () => {
      canvas.removeEventListener('mousedown', startFrost);
      canvas.removeEventListener('touchstart', startFrost);
    };
  }, []);

  return (
    <div className="h-full w-full bg-sky-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-sky-200 opacity-60">
        <h2 className="text-xl font-bold uppercase tracking-[0.6em]">Winter Bloom</h2>
        <p className="text-xs mt-2 italic">Tap to crystallize the silence.</p>
      </div>
    </div>
  );
};

export default FrostGrow;