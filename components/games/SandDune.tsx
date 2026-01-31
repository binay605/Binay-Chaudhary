
import React, { useRef, useEffect } from 'react';

const SandDune: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const layers = 5;
    const points: { x: number, y: number }[][] = [];
    const segments = 40;

    for (let l = 0; l < layers; l++) {
      const layerPoints = [];
      for (let i = 0; i <= segments; i++) {
        layerPoints.push({
          x: (i / segments) * canvas.width,
          y: (canvas.height * 0.4) + (l * 80) + (Math.random() * 20)
        });
      }
      points.push(layerPoints);
    }

    let wind = 0;
    const handleMove = (e: any) => {
      wind = (e.clientX || (e.touches && e.touches[0].clientX) || 0) / canvas.width - 0.5;
    };

    const animate = () => {
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      points.forEach((layer, l) => {
        ctx.fillStyle = `hsl(35, 80%, ${30 + (l * 10)}%)`;
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        
        layer.forEach((p, i) => {
          p.y += Math.sin(Date.now() * 0.001 + i * 0.2 + l) * 0.5;
          p.x += wind * (l + 1);
          
          if (p.x > canvas.width) p.x = 0;
          if (p.x < 0) p.x = canvas.width;

          ctx.lineTo(p.x, p.y);
        });

        ctx.lineTo(canvas.width, canvas.height);
        ctx.closePath();
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-amber-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-1/4 w-full text-center pointer-events-none">
        <h3 className="text-amber-800/40 text-4xl font-bold uppercase tracking-widest">Whispering Sands</h3>
      </div>
    </div>
  );
};

export default SandDune;
