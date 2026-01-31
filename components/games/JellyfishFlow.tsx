import React, { useRef, useEffect } from 'react';

const JellyfishFlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const jellies: any[] = [];
    for(let i=0; i<5; i++) jellies.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 30 + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.02
    });

    const animate = () => {
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      jellies.forEach(j => {
        j.phase += j.speed;
        const offset = Math.sin(j.phase) * 20;
        j.y -= 0.5 + Math.sin(j.phase) * 1;
        if (j.y < -100) j.y = canvas.height + 100;

        // Glow
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#a78bfa';

        // Head
        ctx.fillStyle = 'rgba(167, 139, 250, 0.4)';
        ctx.beginPath();
        ctx.ellipse(j.x, j.y, j.r + offset/2, j.r - offset/4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tentacles
        ctx.strokeStyle = 'rgba(167, 139, 250, 0.2)';
        ctx.lineWidth = 2;
        for(let t=0; t<5; t++) {
           ctx.beginPath();
           ctx.moveTo(j.x - j.r + (t * j.r * 0.5), j.y);
           ctx.lineTo(j.x - j.r + (t * j.r * 0.5) + Math.sin(j.phase*2 + t) * 10, j.y + j.r * 2);
           ctx.stroke();
        }

        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-indigo-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <span className="text-violet-400/20 text-8xl font-black uppercase tracking-tighter">Deep Flow</span>
      </div>
    </div>
  );
};

export default JellyfishFlow;