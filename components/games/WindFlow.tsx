
import React, { useRef, useEffect } from 'react';

const WindFlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: any[] = [];
    const count = 300;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: 0,
        vy: 0,
        size: Math.random() * 2 + 1,
        color: `hsla(${200 + Math.random() * 40}, 60%, 80%, ${Math.random() * 0.5 + 0.1})`
      });
    }

    let mx = -100, my = -100;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      my = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        // Natural drift
        p.vx += (Math.random() - 0.5) * 0.1 + 0.05;
        p.vy += Math.sin(Date.now() * 0.001 + p.x * 0.01) * 0.05;

        // Mouse influence
        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.vx += dx * force * 0.01;
          p.vy += dy * force * 0.01;
        }

        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x > canvas.width) p.x = 0;
        if (p.x < 0) p.x = canvas.width;
        if (p.y > canvas.height) p.y = 0;
        if (p.y < 0) p.y = canvas.height;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <span className="text-slate-300 text-6xl font-black uppercase tracking-widest opacity-20">Breath of Air</span>
      </div>
    </div>
  );
};

export default WindFlow;
