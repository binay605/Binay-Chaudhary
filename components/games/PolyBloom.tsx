import React, { useRef, useEffect } from 'react';

const PolyBloom: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const blooms: any[] = [];

    const animate = () => {
      ctx.fillStyle = '#f5f3ff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.size += 2;
        b.opacity -= 0.01;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.size * 0.01);
        ctx.strokeStyle = `hsla(${b.hue}, 70%, 60%, ${b.opacity})`;
        ctx.lineWidth = 2;

        for (let j = 0; j < 6; j++) {
           ctx.rotate(Math.PI / 3);
           ctx.beginPath();
           ctx.moveTo(0, 0);
           ctx.lineTo(b.size, b.size);
           ctx.lineTo(0, b.size * 1.5);
           ctx.closePath();
           ctx.stroke();
        }
        ctx.restore();

        if (b.opacity <= 0) blooms.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const addBloom = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      blooms.push({ x, y, size: 0, opacity: 1, hue: Math.random() * 360 });
    };

    canvas.addEventListener('mousedown', addBloom);
    canvas.addEventListener('touchstart', addBloom);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-violet-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-violet-400 text-3xl font-black uppercase tracking-[0.5em] opacity-40">Unfold</h2>
      </div>
    </div>
  );
};

export default PolyBloom;