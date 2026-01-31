
import React, { useRef, useEffect } from 'react';

const AuroraGlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const animate = () => {
      const time = Date.now() * 0.0005;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.filter = 'blur(40px)';
      for (let i = 0; i < 3; i++) {
        const h = 120 + i * 40; // Green to Purple
        ctx.fillStyle = `hsla(${h}, 70%, 50%, 0.3)`;
        ctx.beginPath();
        ctx.moveTo(0, canvas.height * 0.2);
        
        for (let x = 0; x <= canvas.width; x += 50) {
          const y = canvas.height * 0.4 + Math.sin(time + x * 0.002 + i) * 150;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(canvas.width, canvas.height * 0.8);
        ctx.lineTo(0, canvas.height * 0.8);
        ctx.fill();
      }
      ctx.filter = 'none';

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2 className="text-indigo-200/20 text-9xl font-black uppercase tracking-widest text-center">Spectral</h2>
      </div>
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-indigo-400 font-bold tracking-widest text-xs uppercase">
        Solar winds in the silent night.
      </div>
    </div>
  );
};

export default AuroraGlow;
