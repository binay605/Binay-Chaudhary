import React, { useRef, useEffect } from 'react';

const NebulaSwirl: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: { angle: number; dist: number; speed: number; color: string }[] = [];
    for (let i = 0; i < 400; i++) {
      particles.push({
        angle: Math.random() * Math.PI * 2,
        dist: 50 + Math.random() * 300,
        speed: 0.005 + Math.random() * 0.01,
        color: `hsla(${Math.random() * 60 + 260}, 80%, 70%, ${Math.random() * 0.5 + 0.3})`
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
        p.angle += p.speed;
        const x = mx + Math.cos(p.angle) * p.dist;
        const y = my + Math.sin(p.angle) * p.dist;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Spiral inward/outward drift
        p.dist += Math.sin(Date.now() * 0.001) * 0.2;
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h3 className="text-purple-500/10 text-[12rem] font-black uppercase tracking-tighter leading-none">Vortex</h3>
      </div>
    </div>
  );
};

export default NebulaSwirl;