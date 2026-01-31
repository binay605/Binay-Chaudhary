import React, { useRef, useEffect } from 'react';

const BiolumeDeep: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const organisms: { x: number; y: number; r: number; phase: number; freq: number }[] = [];
    for (let i = 0; i < 50; i++) {
      organisms.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 2 + Math.random() * 3,
        phase: Math.random() * Math.PI * 2,
        freq: 0.01 + Math.random() * 0.02
      });
    }

    let mx = -1000, my = -1000;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#020617'; // Midnight blue
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      organisms.forEach(o => {
        o.phase += o.freq;
        o.x += Math.sin(o.phase) * 0.2;
        o.y += Math.cos(o.phase) * 0.2;

        const dx = mx - o.x;
        const dy = my - o.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Visibility based on proximity to cursor
        const visibility = Math.max(0, 1 - dist / 200);
        const glow = (Math.sin(o.phase * 5) + 1) / 2;

        if (visibility > 0) {
          ctx.shadowBlur = 10 * visibility;
          ctx.shadowColor = '#38bdf8';
          ctx.fillStyle = `rgba(56, 189, 248, ${visibility * (0.3 + glow * 0.7)})`;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Cursor halo
      const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 200);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.1)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-sky-900 font-bold uppercase tracking-widest text-xs">
        Light in the abyss.
      </div>
    </div>
  );
};

export default BiolumeDeep;