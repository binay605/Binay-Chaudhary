import React, { useRef, useEffect, useState } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const SlimeStretch: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#4ade80');
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const { playSquish } = useZenAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight - 64;

    const particles: { x: number; y: number; ox: number; oy: number; vx: number; vy: number }[] = [];
    const numParticles = 40;
    const radius = 100;

    for (let i = 0; i < numParticles; i++) {
      const angle = (i / numParticles) * Math.PI * 2;
      const x = width / 2 + Math.cos(angle) * radius;
      const y = height / 2 + Math.sin(angle) * radius;
      particles.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#064e3b';
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      ctx.moveTo(particles[0].x, particles[0].y);

      particles.forEach((p, i) => {
        const dx = p.ox - p.x;
        const dy = p.oy - p.y;
        p.vx += dx * 0.05;
        p.vy += dy * 0.05;

        if (mouseRef.current.active) {
          const mdx = mouseRef.current.x - p.x;
          const mdy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (dist < 150) {
            const force = (150 - dist) / 150;
            p.vx += mdx * force * 0.2;
            p.vy += mdy * force * 0.2;
          }
        }

        p.vx *= 0.85;
        p.vy *= 0.85;
        p.x += p.vx;
        p.y += p.vy;

        const nextP = particles[(i + 1) % numParticles];
        const xc = (p.x + nextP.x) / 2;
        const yc = (p.y + nextP.y) / 2;
        ctx.quadraticCurveTo(p.x, p.y, xc, yc);
      });

      ctx.closePath();
      ctx.fillStyle = color;
      ctx.shadowBlur = 20;
      ctx.shadowColor = color;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 5;
      ctx.stroke();

      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight - 64;
    });
    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [color]);

  const updateMouse = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }
    mouseRef.current = { x, y, active: true };
    if (Math.random() > 0.95) playSquish(200, 100, 0.1);
  };

  return (
    <div className="h-full w-full relative bg-emerald-950 overflow-hidden touch-none">
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        {['#4ade80', '#fbbf24', '#f472b6', '#60a5fa', '#a78bfa'].map(c => (
          <button 
            key={c}
            onClick={() => setColor(c)}
            style={{ backgroundColor: c }}
            className={`w-10 h-10 rounded-full border-2 ${color === c ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-60'}`}
          />
        ))}
      </div>
      <canvas
        ref={canvasRef}
        onMouseDown={(e) => { updateMouse(e); mouseRef.current.active = true; playSquish(300, 200, 0.1); }}
        onMouseUp={() => { mouseRef.current.active = false; }}
        onMouseMove={updateMouse}
        onTouchStart={(e) => { updateMouse(e); mouseRef.current.active = true; playSquish(300, 200, 0.1); }}
        onTouchEnd={() => { mouseRef.current.active = false; }}
        onTouchMove={updateMouse}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-emerald-400 font-medium animate-pulse">
        Stretch the neon core... Hear the resistance.
      </div>
    </div>
  );
};

export default SlimeStretch;