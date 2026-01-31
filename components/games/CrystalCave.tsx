import React, { useRef, useEffect } from 'react';

const CrystalCave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const clusters: { x: number; y: number; hue: number; age: number }[] = [];

    const drawCrystal = (x: number, y: number, hue: number, age: number) => {
      ctx.save();
      ctx.translate(x, y);
      const branches = 6;
      for (let i = 0; i < branches; i++) {
        ctx.rotate((Math.PI * 2) / branches);
        const length = age * 5;
        ctx.fillStyle = `hsla(${hue}, 80%, 70%, 0.4)`;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(length / 2, length);
        ctx.lineTo(-length / 2, length);
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = `hsla(${hue}, 80%, 90%, 0.8)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const animate = () => {
      ctx.fillStyle = '#1e1b4b'; // Deep cave purple
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      clusters.forEach((c) => {
        if (c.age < 15) c.age += 0.2;
        drawCrystal(c.x, c.y, c.hue, c.age);
      });

      requestAnimationFrame(animate);
    };

    const addCluster = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      clusters.push({ x, y, hue: Math.random() * 60 + 260, age: 0 });
    };

    canvas.addEventListener('mousedown', addCluster);
    canvas.addEventListener('touchstart', addCluster);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-indigo-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-indigo-300">
        <h2 className="text-xl font-bold uppercase tracking-widest">Crystal Seedling</h2>
        <p className="text-sm opacity-60">Tap the darkness to plant a spark of light.</p>
      </div>
    </div>
  );
};

export default CrystalCave;