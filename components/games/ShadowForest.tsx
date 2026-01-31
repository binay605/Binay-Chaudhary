import React, { useRef, useEffect } from 'react';

const ShadowForest: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const trees: { x: number; y: number; h: number }[] = [];
    for (let i = 0; i < 20; i++) {
      trees.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        h: 50 + Math.random() * 100
      });
    }

    let mx = canvas.width / 2, my = -200;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
      my = (e.clientY || e.touches?.[0]?.clientY - 64) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      trees.forEach(t => {
        const angle = Math.atan2(t.y - my, t.x - mx);
        const dist = Math.sqrt((t.x - mx)**2 + (t.y - my)**2);
        const shadowLen = Math.min(dist * 0.5, 300);

        // Shadow
        ctx.fillStyle = 'rgba(100, 116, 139, 0.2)';
        ctx.beginPath();
        ctx.moveTo(t.x - 5, t.y);
        ctx.lineTo(t.x + 5, t.y);
        ctx.lineTo(t.x + Math.cos(angle) * shadowLen, t.y + Math.sin(angle) * shadowLen);
        ctx.fill();

        // Tree
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(t.x - 5, t.y);
        ctx.lineTo(t.x, t.y - t.h);
        ctx.lineTo(t.x + 5, t.y);
        ctx.fill();
      });

      // Light source hint
      const grad = ctx.createRadialGradient(mx, my, 0, mx, my, 200);
      grad.addColorStop(0, 'rgba(251, 191, 36, 0.1)');
      grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-slate-400 font-bold uppercase tracking-widest">
        The Casting of Light
      </div>
    </div>
  );
};

export default ShadowForest;