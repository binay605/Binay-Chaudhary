
import React, { useRef, useEffect } from 'react';

const RipplePond: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const ripples: any[] = [];

    const animate = () => {
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.rad += 3;
        r.alpha -= 0.01;

        ctx.strokeStyle = `rgba(161, 161, 170, ${r.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.rad, 0, Math.PI * 2);
        ctx.stroke();

        if (r.alpha <= 0) ripples.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const drop = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ripples.push({ x, y, rad: 0, alpha: 0.8 });
    };

    canvas.addEventListener('mousedown', drop);
    canvas.addEventListener('touchmove', drop);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-zinc-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h3 className="text-zinc-700 text-7xl font-black uppercase tracking-tighter opacity-10">Still Waters</h3>
      </div>
    </div>
  );
};

export default RipplePond;
