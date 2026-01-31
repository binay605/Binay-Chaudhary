import React, { useState } from 'react';

interface Plant {
  id: number;
  x: number;
  y: number;
  type: number;
  size: number;
}

const SucculentArranger: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [dragId, setDragId] = useState<number | null>(null);

  const icons = ['🌵', '🌿', '🪴', '🌸', '🏵️', '🍃'];

  const addPlant = () => {
    const newPlant = {
      id: Date.now(),
      x: 50,
      y: 50,
      type: Math.floor(Math.random() * icons.length),
      size: 40 + Math.random() * 40
    };
    setPlants([...plants, newPlant]);
  };

  const handlePointerMove = (e: any) => {
    if (dragId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) / rect.width * 100;
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) / rect.height * 100;
    setPlants(prev => prev.map(p => p.id === dragId ? { ...p, x, y } : p));
  };

  return (
    <div 
      className="h-full w-full bg-stone-50 flex flex-col items-center justify-center p-8 overflow-hidden relative"
      onMouseMove={handlePointerMove}
      onTouchMove={handlePointerMove}
      onMouseUp={() => setDragId(null)}
      onTouchEnd={() => setDragId(null)}
    >
      <div className="absolute top-4 left-4 z-10 flex gap-4">
        <button 
          onClick={addPlant}
          className="bg-emerald-600 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-emerald-700 transition"
        >
          PLANT NEW
        </button>
        <button 
          onClick={() => setPlants([])}
          className="bg-white text-stone-500 px-6 py-2 rounded-full font-bold border border-stone-200 shadow-sm hover:bg-stone-50 transition"
        >
          CLEAR POT
        </button>
      </div>

      <div className="w-full max-w-2xl aspect-square relative bg-stone-200 rounded-[20%_20%_40%_40%] shadow-inner border-b-[20px] border-stone-300">
        <div className="absolute inset-8 bg-stone-800 rounded-full shadow-inner opacity-20 blur-sm" />
        {plants.map(p => (
          <div
            key={p.id}
            onMouseDown={() => setDragId(p.id)}
            onTouchStart={() => setDragId(p.id)}
            style={{ 
              left: `${p.x}%`, 
              top: `${p.y}%`, 
              fontSize: p.size,
              transform: 'translate(-50%, -50%)',
              cursor: dragId === p.id ? 'grabbing' : 'grab'
            }}
            className="absolute select-none active:scale-110 transition-transform"
          >
            {icons[p.type]}
          </div>
        ))}
      </div>

      <div className="mt-12 text-center max-w-sm">
        <h2 className="text-xl font-bold text-stone-700 uppercase tracking-widest">The Desktop Terrarium</h2>
        <p className="text-stone-500 text-sm italic mt-2">Arrange your digital life with patience and care.</p>
      </div>
    </div>
  );
};

export default SucculentArranger;