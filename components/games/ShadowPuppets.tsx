
import React, { useState } from 'react';

interface Puppet {
  id: number;
  x: number;
  y: number;
  type: 'circle' | 'square' | 'triangle';
  size: number;
}

const ShadowPuppets: React.FC = () => {
  const [puppets, setPuppets] = useState<Puppet[]>([
    { id: 1, x: 30, y: 40, type: 'circle', size: 100 },
    { id: 2, x: 60, y: 60, type: 'square', size: 120 },
    { id: 3, x: 45, y: 20, type: 'triangle', size: 110 }
  ]);
  const [dragId, setDragId] = useState<number | null>(null);

  const handlePointerMove = (e: any) => {
    if (dragId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || (e.touches && e.touches[0].clientX)) - rect.left) / rect.width * 100;
    const y = ((e.clientY || (e.touches && e.touches[0].clientY)) - rect.top) / rect.height * 100;
    setPuppets(prev => prev.map(p => p.id === dragId ? { ...p, x, y } : p));
  };

  return (
    <div 
      className="h-full w-full bg-neutral-100 overflow-hidden relative flex flex-col items-center justify-center"
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseUp={() => setDragId(null)}
      onTouchEnd={() => setDragId(null)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-50 to-neutral-200" />
      
      {/* Light source imitation */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-100 blur-[100px] opacity-40 rounded-full" />

      <div className="w-full h-full relative">
        {puppets.map(p => (
          <div
            key={p.id}
            onMouseDown={() => setDragId(p.id)}
            onTouchStart={() => setDragId(p.id)}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              transform: 'translate(-50%, -50%)',
              cursor: dragId === p.id ? 'grabbing' : 'grab',
              clipPath: p.type === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
              borderRadius: p.type === 'circle' ? '50%' : '12px'
            }}
            className={`absolute bg-neutral-800 shadow-[20px_20px_40px_rgba(0,0,0,0.4)] transition-shadow duration-300 ${dragId === p.id ? 'shadow-[40px_40px_80px_rgba(0,0,0,0.5)] scale-105' : ''}`}
          />
        ))}
      </div>

      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-neutral-400 font-bold uppercase tracking-widest text-lg">The Screen of Shadows</h2>
        <p className="text-neutral-300 text-xs mt-2 italic">Rearrange the geometric spirits.</p>
      </div>
    </div>
  );
};

export default ShadowPuppets;
