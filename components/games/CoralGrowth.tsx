import React, { useRef, useEffect } from 'react';

const CoralGrowth: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const drawBranch = (x: number, y: number, length: number, angle: number, depth: number) => {
      if (depth === 0) return;

      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;

      ctx.strokeStyle = `hsla(${330 + depth * 10}, 70%, ${30 + depth * 5}%, ${0.8})`;
      ctx.lineWidth = depth * 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      const numBranches = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < numBranches; i++) {
        const nextAngle = angle + (Math.random() - 0.5) * 1.2;
        const nextLength = length * (0.6 + Math.random() * 0.3);
        drawBranch(endX, endY, nextLength, nextAngle, depth - 1);
      }
    };

    const addCoral = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      drawBranch(x, y, 40, -Math.PI / 2, 6);
    };

    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    canvas.addEventListener('mousedown', addCoral);
    canvas.addEventListener('touchstart', addCoral);

    return () => {
      canvas.removeEventListener('mousedown', addCoral);
      canvas.removeEventListener('touchstart', addCoral);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-rose-300/40">
        <h2 className="text-xl font-bold uppercase tracking-widest">The Hidden Reef</h2>
        <p className="text-xs italic">Tap the darkness to bloom.</p>
      </div>
    </div>
  );
};

export default CoralGrowth;