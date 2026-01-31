import React, { useRef, useEffect } from 'react';

const FluidSilk: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const trails: { x: number; y: number; vx: number; vy: number; color: string; life: number }[] = [];

    const animate = () => {
      ctx.fillStyle = 'rgba(255, 241, 242, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.x += t.vx;
        t.y += t.vy;
        t.vy += 0.1; // Weight
        t.life -= 0.01;

        ctx.strokeStyle = t.color;
        ctx.globalAlpha = t.life;
        ctx.lineWidth = t.life * 15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(t.x - t.vx, t.y - t.vy);
        ctx.stroke();

        if (t.life <= 0) trails.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(animate);
    };

    const spawnSilk = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      for(let i=0; i<3; i++) {
        trails.push({
          x, y,
          vx: (Math.random() - 0.5) * 10,
          vy: -Math.random() * 5,
          color: `hsla(${340 + Math.random() * 40}, 80%, 70%, 0.8)`,
          life: 1
        });
      }
    };

    canvas.addEventListener('mousemove', (e) => e.buttons === 1 && spawnSilk(e));
    canvas.addEventListener('touchmove', spawnSilk);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-rose-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-12 w-full text-center pointer-events-none text-rose-300 font-black uppercase tracking-[0.5em]">
        Weaving Flow
      </div>
    </div>
  );
};

export default FluidSilk;