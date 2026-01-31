
import React, { useRef, useEffect } from 'react';

const GravitySketch: React.FC = () => {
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

    let angle1 = 0;
    let angle2 = 0;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const animate = () => {
      angle1 += 0.02;
      angle2 += 0.025;

      const x = cx + Math.sin(angle1) * 200 + Math.cos(angle2) * 50;
      const y = cy + Math.cos(angle1) * 200 + Math.sin(angle2) * 50;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-slate-400">
        <h2 className="text-xl font-bold uppercase tracking-[0.4em]">Harmonograph</h2>
        <p className="text-xs italic mt-2">The math of beauty unfolding.</p>
      </div>
    </div>
  );
};

export default GravitySketch;
