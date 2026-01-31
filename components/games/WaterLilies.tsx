
import React, { useState } from 'react';

interface Lily {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

const WaterLilies: React.FC = () => {
  const [lilies, setLilies] = useState<Lily[]>(
    Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      size: 60 + Math.random() * 40,
      rotation: Math.random() * 360
    }))
  );
  const [dragId, setDragId] = useState<number | null>(null);

  const handlePointerMove = (e: any) => {
    if (dragId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || (e.touches && e.touches[0].clientX)) - rect.left) / rect.width * 100;
    const y = ((e.clientY || (e.touches && e.touches[0].clientY)) - rect.top) / rect.height * 100;
    setLilies(prev => prev.map(l => l.id === dragId ? { ...l, x, y } : l));
  };

  return (
    <div 
      className="h-full w-full bg-blue-900 overflow-hidden relative"
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseUp={() => setDragId(null)}
      onTouchEnd={() => setDragId(null)}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blue-800 to-indigo-950" />
      
      {lilies.map(l => (
        <div
          key={l.id}
          onMouseDown={() => setDragId(l.id)}
          onTouchStart={() => setDragId(l.id)}
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            width: l.size,
            height: l.size,
            transform: `translate(-50%, -50%) rotate(${l.rotation}deg)`,
            cursor: dragId === l.id ? 'grabbing' : 'grab'
          }}
          className="absolute group active:scale-110 transition-transform"
        >
          {/* Lily Pad */}
          <div className="w-full h-full bg-emerald-600 rounded-full shadow-lg relative overflow-hidden">
             <div className="absolute top-0 left-1/2 w-1 h-1/2 bg-emerald-800/40 -translate-x-1/2" />
             <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-blue-900 rounded-bl-full" />
          </div>
          {/* Flower */}
          <div className="absolute inset-0 m-auto w-1/3 h-1/3 bg-pink-300 rounded-full shadow-inner animate-pulse" />
        </div>
      ))}

      <div className="absolute bottom-12 w-full text-center pointer-events-none text-blue-200/30">
        <h2 className="text-xl font-bold uppercase tracking-widest">Mirror Pond</h2>
        <p className="text-sm italic">Rearrange the floating life.</p>
      </div>
    </div>
  );
};

export default WaterLilies;
