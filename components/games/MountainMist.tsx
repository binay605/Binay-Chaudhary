
import React, { useRef, useEffect } from 'react';

const MountainMist: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const peaks: {x: number, y: number}[] = [];
    const count = 10;
    for(let i=0; i<=count; i++) {
      peaks.push({
        x: (i/count) * canvas.width,
        y: canvas.height * 0.3 + Math.random() * canvas.height * 0.4
      });
    }

    const animate = () => {
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, '#cbd5e1');
      skyGrad.addColorStop(1, '#f1f5f9');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mountains
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      peaks.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(canvas.width, canvas.height);
      ctx.fill();

      // Mist
      const mistY = canvas.height * 0.6 + Math.sin(Date.now() * 0.001) * 50;
      const mistGrad = ctx.createLinearGradient(0, mistY, 0, canvas.height);
      mistGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      mistGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
      mistGrad.addColorStop(1, 'rgba(255, 255, 255, 1)');
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-100 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-slate-400 font-bold uppercase tracking-[0.3em]">The Quiet Peaks</h2>
        <p className="text-slate-300 text-xs mt-2 italic font-medium">Breathe with the rising mist.</p>
      </div>
    </div>
  );
};

export default MountainMist;
