
import React, { useRef, useEffect } from 'react';

const KineticMobile: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    let angle = 0;
    let velocity = 0.01;

    const animate = () => {
      ctx.fillStyle = '#fafaf9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = 100;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.sin(angle) * 0.5);

      // Main cord
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -100);
      ctx.lineTo(0, 100);
      ctx.stroke();

      // Cross bars and weights
      for(let i=0; i<3; i++) {
        const y = 100 + i * 100;
        const w = 200 - i * 50;
        ctx.save();
        ctx.translate(0, y);
        ctx.rotate(Math.sin(angle * (i+1)) * 0.2);
        
        ctx.beginPath();
        ctx.moveTo(-w, 0);
        ctx.lineTo(w, 0);
        ctx.stroke();

        ctx.fillStyle = i === 0 ? '#f43f5e' : (i === 1 ? '#3b82f6' : '#10b981');
        ctx.beginPath();
        ctx.arc(-w, 0, 15, 0, Math.PI * 2);
        ctx.arc(w, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      angle += velocity;
      velocity *= 0.999;
      if(velocity < 0.005) velocity = 0.005;

      requestAnimationFrame(animate);
    };

    const push = () => velocity += 0.05;
    canvas.addEventListener('click', push);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-stone-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-stone-400 font-bold uppercase tracking-widest text-xl">The Pendulum Balance</h2>
        <p className="text-stone-300 text-sm mt-2">Click to set the sculpture in motion.</p>
      </div>
    </div>
  );
};

export default KineticMobile;
