
import React, { useRef, useEffect } from 'react';

const SwarmFlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: any[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: 2
      });
    }

    let mx = canvas.width / 2, my = canvas.height / 2;
    const handleMove = (e: any) => {
      mx = (e.clientX || e.touches?.[0]?.clientX) || mx;
      my = (e.clientY || e.touches?.[0]?.clientY - 64) || my;
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        p.vx += dx / dist * 0.1;
        p.vy += dy / dist * 0.1;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = '#818cf8';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h3 className="text-violet-500/10 text-9xl font-black uppercase tracking-tighter">Unified</h3>
      </div>
    </div>
  );
};

export default SwarmFlow;
