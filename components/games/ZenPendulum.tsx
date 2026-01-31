import React, { useRef, useEffect } from 'react';

const ZenPendulum: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    let angle = Math.PI / 4;
    let aVel = 0;
    let aAcc = 0;
    const gravity = 0.01;
    const length = 300;
    const origin = { x: canvas.width / 2, y: 50 };

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const animate = () => {
      // Semi-clear for trails
      ctx.fillStyle = 'rgba(30, 41, 59, 0.01)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const force = -gravity * Math.sin(angle);
      aAcc = force;
      aVel += aAcc;
      aVel *= 0.995; // Friction
      angle += aVel;

      const x = origin.x + Math.sin(angle) * length;
      const y = origin.y + Math.cos(angle) * length;

      // Draw string
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      // Draw glowing bob
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#38bdf8';
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      requestAnimationFrame(animate);
    };

    const push = () => aVel += 0.05;
    canvas.addEventListener('click', push);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-sky-400 font-bold uppercase tracking-widest text-xs">
        Tap to disturb the swing.
      </div>
    </div>
  );
};

export default ZenPendulum;