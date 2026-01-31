import React, { useRef, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const SilkRibbon: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, px: 0, py: 0, active: false });
  const { playNoise, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const points: {x: number, y: number, px: number, py: number}[] = [];
    const count = 35;
    const spacing = 12;

    for (let i = 0; i < count; i++) {
      const x = canvas.width / 2;
      const y = canvas.height / 2 + i * spacing;
      points.push({ x, y, px: x, py: y });
    }

    const animate = () => {
      ctx.fillStyle = '#fff1f2';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (mouse.current.active) {
        points[0].x = mouse.current.x;
        points[0].y = mouse.current.y;
        
        // Velocity-based sound
        const dx = mouse.current.x - mouse.current.px;
        const dy = mouse.current.y - mouse.current.py;
        const vel = Math.sqrt(dx*dx + dy*dy);
        if (vel > 10) {
            playNoise(0.1, 1000 + vel * 20, Math.min(0.05, vel / 1000));
            if (vel > 40) triggerHaptic(2);
        }
        mouse.current.px = mouse.current.x;
        mouse.current.py = mouse.current.y;
      } else {
        points[0].x += (canvas.width / 2 + Math.sin(Date.now() * 0.002) * 120 - points[0].x) * 0.1;
        points[0].y += (canvas.height / 2 + Math.cos(Date.now() * 0.003) * 120 - points[0].y) * 0.1;
      }

      // Physics
      for (let i = 1; i < count; i++) {
        const p = points[i];
        const vx = (p.x - p.px) * 0.94;
        const vy = (p.y - p.py) * 0.94 + 0.15;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy;
      }

      // Constraints
      for (let j = 0; j < 5; j++) {
        for (let i = 0; i < count - 1; i++) {
          const p1 = points[i];
          const p2 = points[i+1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const diff = (spacing - dist) / dist;
          const offsetX = dx * diff * 0.5;
          const offsetY = dy * diff * 0.5;
          p1.x -= offsetX;
          p1.y -= offsetY;
          p2.x += offsetX;
          p2.y += offsetY;
        }
      }

      // Draw with soft glow
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < count - 2; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(251, 113, 133, 0.4)';
      ctx.stroke();
      ctx.shadowBlur = 0;

      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      mouse.current.y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    canvas.addEventListener('mousedown', () => mouse.current.active = true);
    canvas.addEventListener('touchstart', () => mouse.current.active = true);
    canvas.addEventListener('mouseup', () => mouse.current.active = false);
    canvas.addEventListener('touchend', () => mouse.current.active = false);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-rose-50 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h2 className="text-rose-200 text-9xl font-black uppercase tracking-tighter opacity-30">Flow</h2>
      </div>
    </div>
  );
};

export default SilkRibbon;