import React, { useRef, useEffect } from 'react';

const MossyStones: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Draw grey background stones
    ctx.fillStyle = '#4b5563';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for(let i=0; i<20; i++) {
        ctx.fillStyle = '#374151';
        ctx.beginPath();
        ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, 50 + Math.random()*100, 0, Math.PI*2);
        ctx.fill();
    }

    const growMoss = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          const ox = (Math.random() - 0.5) * 60;
          const oy = (Math.random() - 0.5) * 60;
          ctx.fillStyle = `hsla(${80 + Math.random()*40}, 60%, ${20 + Math.random()*30}%, 0.4)`;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, 2 + Math.random()*8, 0, Math.PI * 2);
          ctx.fill();
        }, i * 20);
      }
    };

    canvas.addEventListener('mousedown', growMoss);
    canvas.addEventListener('touchmove', growMoss);
    return () => {
      canvas.removeEventListener('mousedown', growMoss);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-800 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none text-emerald-400 font-black uppercase tracking-[0.5em] opacity-30">
        Ancient Bloom
      </div>
    </div>
  );
};

export default MossyStones;