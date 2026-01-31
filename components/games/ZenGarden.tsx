import React, { useRef, useEffect, useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

interface Stone {
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
}

const ZenGarden: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stones, setStones] = useState<Stone[]>([]);
  const [isRaking, setIsRaking] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const { playNoise, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Soft sand color
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Initial organic sand texture
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for(let i=0; i<canvas.width; i+=6) {
       ctx.beginPath();
       ctx.moveTo(i, 0);
       ctx.lineTo(i + (Math.random() - 0.5) * 20, canvas.height);
       ctx.stroke();
    }
  }, []);

  const drawRake = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !isRaking) return;

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    const spacing = 8;
    const numProngs = 6;

    for (let i = -numProngs / 2; i <= numProngs / 2; i++) {
      ctx.beginPath();
      ctx.moveTo(lastPos.current.x + i * spacing, lastPos.current.y);
      ctx.lineTo(x + i * spacing, y);
      ctx.stroke();
    }

    if (Math.random() > 0.8) {
      playNoise(0.05, 800, 0.01);
    }
    
    lastPos.current = { x, y };
  };

  const handlePointerDown = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    
    setIsRaking(true);
    lastPos.current = { x, y };
    triggerHaptic(5);
  };

  const handlePointerMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    drawRake(x, y);
  };

  const addStone = () => {
    const newStone: Stone = {
      x: Math.random() * (window.innerWidth - 100) + 50,
      y: Math.random() * (window.innerHeight - 200) + 100,
      size: 40 + Math.random() * 60,
      rotation: Math.random() * Math.PI,
      color: ['#4b5563', '#374151', '#1f2937', '#6b7280'][Math.floor(Math.random() * 4)]
    };
    setStones([...stones, newStone]);
    triggerHaptic([10, 5, 10]);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setStones([]);
    triggerHaptic(20);
  };

  return (
    <div className="h-full w-full relative bg-gray-100 overflow-hidden touch-none game-transition-enter">
      <div className="absolute top-6 left-6 z-10 flex gap-4 bg-white/60 p-2 rounded-[2rem] backdrop-blur-md shadow-xl border border-white/50">
        <button onClick={addStone} className="bg-slate-800 text-white px-6 py-3 rounded-full shadow-lg font-black uppercase tracking-widest text-[10px] hover:bg-slate-700 transition active:scale-95">Place Stone</button>
        <button onClick={clear} className="bg-white text-slate-500 px-6 py-3 rounded-full shadow-lg font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition border border-slate-100">Reset Garden</button>
      </div>

      <canvas
        ref={canvasRef}
        onMouseDown={handlePointerDown}
        onMouseUp={() => setIsRaking(false)}
        onMouseMove={handlePointerMove}
        onTouchStart={handlePointerDown}
        onTouchEnd={() => setIsRaking(false)}
        onTouchMove={handlePointerMove}
        className="w-full h-full cursor-crosshair"
      />

      {stones.map((stone, i) => (
        <div
          key={i}
          className="absolute pointer-events-none shadow-2xl rounded-[45%_55%_65%_35%] animate-in zoom-in duration-700"
          style={{
            left: stone.x,
            top: stone.y,
            width: stone.size,
            height: stone.size * 0.85,
            backgroundColor: stone.color,
            transform: `translate(-50%, -50%) rotate(${stone.rotation}rad)`,
            boxShadow: 'inset -8px -8px 20px rgba(0,0,0,0.5), 12px 12px 25px rgba(0,0,0,0.15)',
            border: '1px solid rgba(255,255,255,0.05)'
          }}
        >
           <div className="w-full h-full bg-gradient-to-tr from-black/20 to-white/10 rounded-full" />
        </div>
      ))}

      <div className="absolute bottom-10 w-full text-center pointer-events-none text-slate-400 font-black uppercase tracking-[1em] text-[10px] opacity-40">
        Mindful Geometry
      </div>
    </div>
  );
};

export default ZenGarden;