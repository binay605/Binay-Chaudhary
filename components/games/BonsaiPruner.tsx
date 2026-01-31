import React, { useState, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

interface Leaf {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  hue: number;
  removed: boolean;
}

const BonsaiPruner: React.FC = () => {
  const [leaves, setLeaves] = useState<Leaf[]>([]);
  const { playNoise, playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    reset();
  }, []);

  const reset = () => {
    const newLeaves = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: 35 + Math.random() * 30,
        y: 15 + Math.random() * 45,
        size: 20 + Math.random() * 20,
        rotation: Math.random() * 360,
        hue: 120 + Math.random() * 30,
        removed: false
      }));
    setLeaves(newLeaves);
    triggerHaptic(20);
  };

  const prune = (id: number) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, removed: true } : l));
    
    // Snip sound synthesis
    playNoise(0.05, 5000, 0.05);
    playChime(800 + Math.random()*400, 'triangle', 0.1, 0.03);
    triggerHaptic(5);
  };

  return (
    <div className="h-full w-full bg-emerald-50 flex flex-col items-center justify-center p-8 overflow-hidden game-transition-enter">
      <div className="relative w-full max-w-2xl h-[550px] animate-in fade-in duration-1000">
        {/* Trunk - Minimalist Aesthetic */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-10 h-72 bg-gradient-to-t from-orange-950 to-amber-900 rounded-t-full shadow-2xl">
           <div className="absolute top-10 -left-20 w-32 h-6 bg-amber-900 -rotate-12 origin-right rounded-full shadow-md" />
           <div className="absolute top-28 -right-24 w-40 h-6 bg-amber-900 rotate-[15deg] origin-left rounded-full shadow-md" />
           <div className="absolute top-48 -left-12 w-24 h-4 bg-amber-900 -rotate-[25deg] origin-right rounded-full" />
        </div>

        {/* Pot */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-80 h-24 bg-stone-800 rounded-b-[4rem] shadow-2xl z-30 flex flex-col items-center">
          <div className="w-full h-6 bg-stone-700 rounded-t-2xl shadow-inner" />
          <div className="mt-4 w-12 h-1 bg-white/5 rounded-full" />
        </div>

        {/* Leaves */}
        {leaves.map(leaf => !leaf.removed && (
          <div
            key={leaf.id}
            onClick={() => prune(leaf.id)}
            style={{
              left: `${leaf.x}%`,
              top: `${leaf.y}%`,
              width: leaf.size,
              height: leaf.size * 0.7,
              transform: `rotate(${leaf.rotation}deg)`,
              backgroundColor: `hsl(${leaf.hue}, 60%, 40%)`,
              boxShadow: 'inset -2px -2px 10px rgba(0,0,0,0.3)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
            className="absolute rounded-[5%_95%_10%_90%] cursor-crosshair hover:bg-emerald-400 hover:scale-125 hover:shadow-xl border border-emerald-900/20 active:scale-50 opacity-90"
          />
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-6 z-40">
        <div className="text-center">
            <h2 className="text-emerald-900 text-2xl font-black uppercase tracking-[0.4em]">Reduction</h2>
            <p className="text-emerald-700/40 text-[10px] font-bold uppercase tracking-widest mt-2">Clip the noise. Find the silence.</p>
        </div>
        <button 
          onClick={reset}
          className="bg-white/80 backdrop-blur-md text-emerald-800 px-10 py-3 rounded-full font-black text-[10px] tracking-[0.3em] uppercase shadow-xl hover:bg-emerald-500 hover:text-white transition-all active:scale-95 border border-emerald-100"
        >
          RESTORE LIFE
        </button>
      </div>
    </div>
  );
};

export default BonsaiPruner;