import React, { useRef, useEffect, useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const MandalaMirror: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#f43f5e');
  const [segments, setSegments] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = 3;
    
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (('touches' in e) ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (('touches' in e) ? e.touches[0].clientY : e.clientY) - rect.top;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const angleStep = (Math.PI * 2) / segments;

    // Audio feedback based on distance from center
    const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
    if (Math.random() > 0.9) {
      playChime(200 + (dist / 2), 'sine', 0.5, 0.05);
    }

    ctx.strokeStyle = color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;

    for (let i = 0; i < segments; i++) {
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(i * angleStep);
      const x1 = lastPos.current.x - centerX;
      const y1 = lastPos.current.y - centerY;
      const x2 = x - centerX;
      const y2 = y - centerY;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.scale(1, -1);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }
    lastPos.current = { x, y };
  };

  const handleDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (('touches' in e) ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (('touches' in e) ? e.touches[0].clientY : e.clientY) - rect.top;
    lastPos.current = { x, y };
    playChime(400, 'sine', 0.2, 0.1, true);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    triggerHaptic(20);
    playChime(100, 'triangle', 0.5, 0.1);
  };

  return (
    <div className="h-full w-full relative bg-slate-900 overflow-hidden touch-none game-transition-enter">
      <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 max-w-[80%]">
        <div className="flex gap-1 mr-4 bg-black/20 p-2 rounded-full backdrop-blur-md">
          {['#f43f5e', '#fbbf24', '#34d399', '#38bdf8', '#818cf8', '#ffffff'].map(c => (
            <button 
              key={c}
              onClick={() => { setColor(c); playChime(600, 'sine', 0.1, 0.1); }}
              style={{ backgroundColor: c }}
              className={`w-8 h-8 rounded-full border-2 ${color === c ? 'border-white scale-110' : 'border-transparent opacity-60'}`}
            />
          ))}
        </div>
        <button onClick={clear} className="bg-slate-800 text-white px-6 py-2 rounded-full text-[10px] font-black tracking-widest border border-slate-700 hover:bg-slate-700">CLEAR</button>
      </div>
      <canvas ref={canvasRef} onMouseDown={handleDown} onMouseUp={() => setIsDrawing(false)} onMouseMove={draw} onTouchStart={handleDown} onTouchEnd={() => setIsDrawing(false)} onTouchMove={draw} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-slate-500 font-bold uppercase tracking-[0.5em] text-[10px]">
        Mirrored Stillness
      </div>
    </div>
  );
};

export default MandalaMirror;