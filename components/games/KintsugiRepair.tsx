import React, { useState } from 'react';

interface Piece {
  id: number;
  x: number;
  y: number;
  rotation: number;
  path: string;
  color: string;
}

const KintsugiRepair: React.FC = () => {
  const [pieces, setPieces] = useState<Piece[]>([
    { id: 1, x: 20, y: 30, rotation: 45, color: '#fef3c7', path: 'polygon(0 0, 100% 0, 100% 100%, 50% 70%)' },
    { id: 2, x: 70, y: 20, rotation: -30, color: '#fde68a', path: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' },
    { id: 3, x: 40, y: 70, rotation: 15, color: '#fef3c7', path: 'polygon(20% 0, 80% 0, 100% 100%, 0 100%)' }
  ]);
  const [dragId, setDragId] = useState<number | null>(null);

  const handlePointerMove = (e: any) => {
    if (dragId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) / rect.width * 100;
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) / rect.height * 100;
    setPieces(prev => prev.map(p => p.id === dragId ? { ...p, x, y } : p));
  };

  return (
    <div 
      className="h-full w-full bg-stone-100 flex flex-col items-center justify-center p-8 overflow-hidden relative"
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseUp={() => setDragId(null)}
      onTouchEnd={() => setDragId(null)}
    >
      <div className="w-full h-full relative">
        {/* Cracks in the foundation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
           <div className="w-96 h-96 border-4 border-amber-600 rounded-full border-dashed animate-pulse" />
        </div>

        {pieces.map(p => (
          <div
            key={p.id}
            onMouseDown={() => setDragId(p.id)}
            onTouchStart={() => setDragId(p.id)}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              clipPath: p.path,
              transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
              width: '150px',
              height: '150px',
              cursor: dragId === p.id ? 'grabbing' : 'grab',
              boxShadow: dragId === p.id ? '0 10px 20px rgba(0,0,0,0.2)' : 'none',
              border: '2px solid #d97706' // Gold lacquer look
            }}
            className="absolute transition-shadow active:scale-105"
          />
        ))}
      </div>

      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-stone-700 text-xl font-bold uppercase tracking-widest">Kintsugi</h2>
        <p className="text-stone-500 text-sm mt-2 italic">Golden repair. Honor the history of the break.</p>
        <button 
          onClick={() => setPieces(prev => prev.map(p => ({...p, rotation: (Math.random() - 0.5) * 180})))}
          className="mt-8 bg-amber-600 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-amber-700 transition"
        >
          SCATTER SHARDS
        </button>
      </div>
    </div>
  );
};

export default KintsugiRepair;