import React, { useRef, useEffect } from 'react';

const MagneticSand: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const count = 1500;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: 0,
        vy: 0,
      });
    }

    let mx = -1000, my = -1000;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#18181b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#a1a1aa';
      particles.forEach(p => {
        const dx = mx - p.x;
        const dy = my - p.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq);

        if (dist < 200) {
          const force = (200 - dist) / 200;
          p.vx += dx * force * 0.02;
          p.vy += dy * force * 0.02;
        }

        p.vx *= 0.95;
        p.vy *= 0.95;
        p.x += p.vx + (Math.random() - 0.5) * 0.5;
        p.y += p.vy + (Math.random() - 0.5) * 0.5;

        // Containment
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillRect(p.x, p.y, 1.5, 1.5);
      });

      requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-zinc-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-8 w-full text-center pointer-events-none">
        <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs">A Magnetic Presence</span>
      </div>
    </div>
  );
};

export default MagneticSand;