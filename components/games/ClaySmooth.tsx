import React, { useRef, useEffect } from 'react';

const ClaySmooth: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const grid: number[][] = [];
    const rows = 40, cols = 40;
    for (let i = 0; i <= rows; i++) {
      grid[i] = [];
      for (let j = 0; j <= cols; j++) {
        grid[i][j] = 0;
      }
    }

    const animate = () => {
      ctx.fillStyle = '#fef3c7'; // Clay color
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(120, 53, 15, 0.1)';
      ctx.lineWidth = 1;

      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
          const x = (j / cols) * canvas.width;
          const y = (i / rows) * canvas.height;
          const offset = grid[i][j];

          ctx.beginPath();
          ctx.rect(x + offset, y + offset, canvas.width / cols, canvas.height / rows);
          ctx.fillStyle = `hsl(30, 60%, ${70 + offset}%)`;
          ctx.fill();
          ctx.stroke();
        }
      }
      requestAnimationFrame(animate);
    };

    const interact = (e: any) => {
      if (!e.buttons && !e.touches) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      const r = Math.floor((my / canvas.height) * rows);
      const c = Math.floor((mx / canvas.width) * cols);

      for (let i = Math.max(0, r-3); i < Math.min(rows, r+3); i++) {
        for (let j = Math.max(0, c-3); j < Math.min(cols, c+3); j++) {
          grid[i][j] = Math.min(20, grid[i][j] + 2);
        }
      }
    };

    canvas.addEventListener('mousemove', interact);
    canvas.addEventListener('touchmove', interact);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-amber-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-amber-900 opacity-40 uppercase tracking-widest text-sm font-bold">
        Smoothing the Earth
      </div>
    </div>
  );
};

export default ClaySmooth;