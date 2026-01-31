import React, { useRef, useEffect } from 'react';

const CloudSculptor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const clouds: { x: number; y: number; r: number }[] = [];
    for (let i = 0; i < 30; i++) {
      clouds.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 400,
        y: canvas.height / 2 + (Math.random() - 0.5) * 300,
        r: 40 + Math.random() * 60
      });
    }

    const animate = () => {
      ctx.fillStyle = '#bae6fd'; // Sky blue
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.filter = 'blur(20px)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      clouds.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.filter = 'none';

      requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: any) => {
      if (!e.buttons && !e.touches) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      clouds.forEach(c => {
        const dx = mx - c.x;
        const dy = my - c.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < c.r + 50) {
          c.x += dx * 0.05;
          c.y += dy * 0.05;
        }
      });
    };

    canvas.addEventListener('mousemove', handlePointerMove);
    canvas.addEventListener('touchmove', handlePointerMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-sky-200 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-white text-3xl font-black uppercase tracking-tighter opacity-40">Pareidolia</h2>
        <p className="text-sky-700/50 text-sm mt-2 font-bold italic">What do you see in the drift?</p>
      </div>
    </div>
  );
};

export default CloudSculptor;