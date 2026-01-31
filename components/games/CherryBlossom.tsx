import React, { useRef, useEffect } from 'react';

const CherryBlossom: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const petals: any[] = [];
    for (let i = 0; i < 60; i++) {
      petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 5 + Math.random() * 5,
        v: 0.5 + Math.random() * 1,
        angle: Math.random() * Math.PI * 2,
        rot: (Math.random() - 0.5) * 0.05
      });
    }

    let mx = -1000, my = -1000;

    const animate = () => {
      ctx.fillStyle = '#fff1f2'; // Soft pink background
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      petals.forEach(p => {
        p.y += p.v;
        p.x += Math.sin(p.angle) * 0.5;
        p.angle += 0.01;
        p.rot += 0.01;

        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }

        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          p.x += dx * 0.05;
          p.y += dy * 0.05;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#fbcfe8';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
        // Inner petal detail
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 0.4, p.r * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-pink-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h2 className="text-pink-300 text-7xl font-black uppercase tracking-tighter opacity-20">Hanami</h2>
      </div>
    </div>
  );
};

export default CherryBlossom;