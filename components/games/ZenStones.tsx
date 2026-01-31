
import React, { useState } from 'react';

interface Stone {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

const ZenStones: React.FC = () => {
  const [stones, setStones] = useState<Stone[]>([]);
  const [dragId, setDragId] = useState<number | null>(null);

  const addStone = () => {
    const newStone = {
      id: Date.now(),
      x: 50,
      y: 50,
      w: 80 + Math.random() * 40,
      h: 40 + Math.random() * 20,
      color: `hsl(0, 0%, ${20 + Math.random() * 40}%)`
    };
    setStones([...stones, newStone]);
  };

  const handlePointerDown = (id: number) => setDragId(id);
  const handlePointerMove = (e: any) => {
    if (dragId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) / rect.width * 100;
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) / rect.height * 100;
    setStones(prev => prev.map(s => s.id === dragId ? { ...s, x, y } : s));
  };

  return (
    <div 
      className="h-full w-full bg-slate-200 overflow-hidden relative"
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseUp={() => setDragId(null)}
      onTouchEnd={() => setDragId(null)}
    >
      <div className="absolute top-4 left-4 z-10">
        <button 
          onClick={addStone}
          className="bg-white px-6 py-2 rounded-full shadow-lg font-bold text-slate-700 hover:bg-slate-50 transition"
        >
          New Stone
        </button>
      </div>

      <div className="w-full h-full relative">
        {stones.map(s => (
          <div 
            key={s.id}
            onMouseDown={() => handlePointerDown(s.id)}
            onTouchStart={() => handlePointerDown(s.id)}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.w,
              height: s.h,
              backgroundColor: s.color,
              transform: 'translate(-50%, -50%)',
              cursor: dragId === s.id ? 'grabbing' : 'grab'
            }}
            className="absolute rounded-[50%_50%_50%_50%/60%_60%_40%_40%] shadow-xl border-b-4 border-black/20 select-none active:scale-105 transition-transform"
          >
            <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent rounded-full" />
          </div>
        ))}
      </div>

      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-400 font-bold uppercase tracking-widest">
        Find your path... Arrange the weights.
      </div>
    </div>
  );
};

export default ZenStones;
