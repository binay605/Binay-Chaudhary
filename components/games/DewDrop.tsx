import React, { useRef, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const DewDrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drops = useRef<any[]>([]);
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const init = () => {
      drops.current = [];
      for (let i = 0; i < 28; i++) {
        drops.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 15 + Math.random() * 20,
          targetR: 15 + Math.random() * 20,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          hue: 180 + Math.random() * 40
        });
      }
    };
    init();

    const animate = () => {
      ctx.fillStyle = '#f8fafc'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Metabal-style blur for liquid feel
      ctx.filter = 'blur(12px) contrast(30)';
      
      for (let i = 0; i < drops.current.length; i++) {
        const d = drops.current[i];
        d.r += (d.targetR - d.r) * 0.1;
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

        ctx.fillStyle = `hsla(${d.hue}, 70%, 60%, 0.9)`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < drops.current.length; j++) {
          const d2 = drops.current[j];
          const dx = d.x - d2.x;
          const dy = d.y - d2.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          
          if (dist < d.r + d2.r) {
            // Merging logic
            d.targetR = Math.sqrt(d.r*d.r + d2.r*d2.r);
            d.x = (d.x + d2.x) / 2;
            d.y = (d.y + d2.y) / 2;
            drops.current.splice(j, 1);
            playChime(200 - d.targetR, 'sine', 0.8, 0.1, true);
            triggerHaptic(10);
          }
        }
      }
      ctx.filter = 'none';
      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      drops.current.forEach(d => {
        const dx = mx - d.x;
        const dy = my - d.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 150) {
          d.vx += dx * 0.005;
          d.vy += dy * 0.005;
        }
      });
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
        cancelAnimationFrame(animId);
        canvas.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-cyan-800/10 text-9xl font-black uppercase tracking-tighter">Liquid</h2>
      </div>
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-cyan-600/30 text-xs font-black uppercase tracking-[1em]">
        Merge Droplets
      </div>
    </div>
  );
};

export default DewDrop;