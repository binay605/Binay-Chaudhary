
import React, { useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
}

const StarPainter: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);

  const addStar = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setStars([...stars, { id: Date.now(), x, y, size: 2 + Math.random() * 4 }]);
  };

  return (
    <div 
      className="h-full w-full bg-slate-950 overflow-hidden relative"
      onClick={addStar}
    >
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {stars.map((s, i) => i > 0 && (
          <line
            key={`l-${s.id}`}
            x1={stars[i-1].x} y1={stars[i-1].y}
            x2={s.x} y2={s.y}
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="1"
            className="animate-pulse"
          />
        ))}
      </svg>
      
      {stars.map(s => (
        <div 
          key={s.id}
          style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
          className="absolute bg-white rounded-full shadow-[0_0_15px_white] -translate-x-1/2 -translate-y-1/2"
        />
      ))}

      <div className="absolute top-8 w-full text-center pointer-events-none">
        <h3 className="text-blue-200/40 text-2xl font-bold uppercase tracking-widest">Sky Weaver</h3>
        <p className="text-blue-100/20 text-xs mt-2">Connect the points of light to find your path.</p>
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); setStars([]); }}
        className="absolute bottom-8 right-8 bg-white/10 text-white/40 px-4 py-2 rounded-full text-xs font-bold hover:bg-white/20 transition"
      >
        RESET GALAXY
      </button>
    </div>
  );
};

export default StarPainter;
