import React, { useRef, useEffect } from 'react';

const FireflyJar: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const fireflies: any[] = [];
    for (let i = 0; i < 30; i++) {
      fireflies.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        phase: Math.random() * Math.PI * 2
      });
    }

    let mx = -1000, my = -1000;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw "Jar" hint
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(mx, my, 80, 0, Math.PI * 2);
      ctx.stroke();

      fireflies.forEach(f => {
        const dx = mx - f.x;
        const dy = my - f.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < 200) {
          f.vx += dx * 0.002;
          f.vy += dy * 0.002;
        }

        f.vx *= 0.98;
        f.vy *= 0.98;
        f.x += f.vx + Math.sin(f.phase) * 0.5;
        f.y += f.vy + Math.cos(f.phase) * 0.5;
        f.phase += 0.05;

        // Glow
        const brightness = (Math.sin(f.phase) + 1) / 2;
        ctx.shadowBlur = 10 * brightness;
        ctx.shadowColor = '#facc15';
        ctx.fillStyle = `rgba(250, 204, 21, ${brightness})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-yellow-500 opacity-40 uppercase tracking-[0.8em] text-xs">
        Be the Beacon
      </div>
    </div>
  );
};

export default FireflyJar;