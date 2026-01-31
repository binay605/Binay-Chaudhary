
import React, { useRef, useEffect } from 'react';

const GrassSway: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const blades: any[] = [];
    const count = 150;

    for (let i = 0; i < count; i++) {
      blades.push({
        x: Math.random() * canvas.width,
        h: 100 + Math.random() * 150,
        angle: 0,
        targetAngle: 0,
        color: `hsl(${100 + Math.random() * 40}, 50%, ${40 + Math.random() * 20}%)`
      });
    }

    let mx = -100, my = -100;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      my = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blades.forEach(b => {
        const dx = mx - b.x;
        const dist = Math.abs(dx);
        
        if (dist < 100) {
          b.targetAngle = (dx / 100) * 0.5;
        } else {
          b.targetAngle = Math.sin(Date.now() * 0.002 + b.x) * 0.1;
        }

        b.angle += (b.targetAngle - b.angle) * 0.1;

        ctx.strokeStyle = b.color;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x, canvas.height);
        const cp1x = b.x + b.angle * 50;
        const cp1y = canvas.height - b.h * 0.5;
        const endx = b.x + b.angle * 100;
        const endy = canvas.height - b.h;
        ctx.quadraticCurveTo(cp1x, cp1y, endx, endy);
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-green-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute bottom-24 w-full text-center pointer-events-none">
        <p className="text-green-800/40 text-sm font-bold uppercase tracking-widest">Brush the Tallgrass</p>
      </div>
    </div>
  );
};

export default GrassSway;
