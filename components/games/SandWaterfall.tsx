import React, { useRef, useEffect } from 'react';

const SandWaterfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: { x: number; y: number; vy: number; color: string }[] = [];

    const animate = () => {
      ctx.fillStyle = '#fef3c7'; // Sand background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create new sand particles
      if (Math.random() > 0.1) {
        particles.push({
          x: canvas.width / 2 + (Math.random() - 0.5) * 40,
          y: -10,
          vy: 2 + Math.random() * 2,
          color: `hsl(35, 70%, ${40 + Math.random() * 20}%)`
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.vy;
        
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.y > canvas.height) particles.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-amber-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-x-0 bottom-12 flex flex-col items-center pointer-events-none">
        <h2 className="text-amber-800 text-3xl font-black uppercase tracking-tighter opacity-20">Temporal</h2>
        <p className="text-amber-700/40 text-xs font-bold uppercase tracking-widest mt-2">Flowing into the present.</p>
      </div>
    </div>
  );
};

export default SandWaterfall;