
import React, { useRef, useEffect } from 'react';

const ForestBreath: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const animate = () => {
      const time = Date.now() * 0.001;
      const breathe = Math.sin(time * 0.5); // Slow breathing cycle

      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Light shafts
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, `rgba(255, 255, 200, ${0.1 + breathe * 0.05})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw trees
      for (let i = 0; i < 5; i++) {
        const x = (canvas.width / 4) * i + Math.sin(time + i) * 20;
        ctx.fillStyle = '#065f46';
        ctx.beginPath();
        ctx.moveTo(x - 40, canvas.height);
        ctx.lineTo(x, canvas.height - 400 - breathe * 20);
        ctx.lineTo(x + 40, canvas.height);
        ctx.fill();
      }

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-emerald-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-emerald-200 text-2xl font-bold tracking-[0.2em] uppercase opacity-60">Canopy Rhythm</h2>
        <p className="text-emerald-400/40 text-sm mt-2 italic">Breathe with the light.</p>
      </div>
    </div>
  );
};

export default ForestBreath;
