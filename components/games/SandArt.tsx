import React, { useRef, useEffect, useState } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const SandArt: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#e2d1c3');
  const [isDrawing, setIsDrawing] = useState(false);
  const { playNoise } = useZenAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.fillStyle = '#1e293b'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY - 64;
    } else {
      x = e.clientX;
      y = e.clientY - 64;
    }

    ctx.fillStyle = color;
    // Higher density for more "liquid" feel
    for (let i = 0; i < 35; i++) {
      const offsetX = (Math.random() - 0.5) * 45;
      const offsetY = (Math.random() - 0.5) * 45;
      const radius = Math.random() * 2.5;
      
      // Slight drift towards bottom to simulate gravity
      const gravity = Math.random() * 3;
      
      ctx.beginPath();
      ctx.arc(x + offsetX, y + offsetY + gravity, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    if (Math.random() > 0.6) {
      playNoise(0.04, 1500, 0.015);
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="h-full w-full relative bg-slate-900 overflow-hidden touch-none game-transition-enter">
      <div className="absolute top-6 left-6 z-10 flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="flex gap-3 bg-white/10 p-3 rounded-full backdrop-blur-md border border-white/5 shadow-2xl">
          {['#e2d1c3', '#fef3c7', '#fdba74', '#4ade80', '#60a5fa', '#f472b6'].map(c => (
            <button 
              key={c}
              onClick={() => setColor(c)}
              style={{ backgroundColor: c }}
              className={`w-10 h-10 rounded-full transition-all duration-500 border-2 ${color === c ? 'border-white scale-125 shadow-lg' : 'border-transparent opacity-40 hover:opacity-80'}`}
            />
          ))}
        </div>
        <button 
          onClick={clear}
          className="bg-slate-800 text-slate-300 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-slate-700 hover:bg-slate-700 transition shadow-xl"
        >
          Reset Canvas
        </button>
      </div>

      <canvas
        ref={canvasRef}
        onMouseDown={() => setIsDrawing(true)}
        onMouseUp={() => setIsDrawing(false)}
        onMouseMove={draw}
        onTouchStart={() => setIsDrawing(true)}
        onTouchEnd={() => setIsDrawing(false)}
        onTouchMove={draw}
        className="w-full h-full cursor-crosshair"
      />

      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-500 text-xs font-black uppercase tracking-[1em] opacity-40">
        Grain by Grain
      </div>
    </div>
  );
};

export default SandArt;