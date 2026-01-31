import React, { useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const PebbleStack: React.FC = () => {
  const [pebbles, setPebbles] = useState<any[]>([]);
  const { playChime, triggerHaptic } = useZenFeedback();

  const addPebble = () => {
    const width = 80 + Math.random() * 60;
    const newPebble = {
      id: Date.now(),
      x: 50 + (Math.random() - 0.5) * 5,
      width,
      height: 30 + Math.random() * 20,
      color: `hsl(0, 0%, ${35 + Math.random() * 30}%)`,
      rotation: (Math.random() - 0.5) * 8
    };
    setPebbles([newPebble, ...pebbles]);
    
    // Deeper clink for bigger rocks
    const freq = 300 - (width / 2);
    playChime(freq, 'triangle', 0.3, 0.1, true);
    triggerHaptic([10, 5, 15]);
  };

  const clear = () => {
    setPebbles([]);
    playChime(150, 'sine', 0.6, 0.05);
    triggerHaptic(30);
  };

  return (
    <div className="h-full w-full bg-stone-100/50 flex flex-col items-center justify-end p-16 overflow-hidden game-transition-enter">
      <div className="flex flex-col-reverse items-center gap-1 mb-20 relative w-full max-w-sm">
        <div className="w-72 h-6 bg-stone-300 rounded-full shadow-inner mb-4 border-b-2 border-white/50" />
        {pebbles.map((p, i) => (
          <div
            key={p.id}
            style={{
              width: p.width,
              height: p.height,
              backgroundColor: p.color,
              transform: `rotate(${p.rotation}deg)`,
              zIndex: pebbles.length - i
            }}
            className="rounded-[45%_55%_65%_35%] shadow-2xl border-b-4 border-black/20 animate-in slide-in-from-top-12 duration-500 ease-out flex items-center justify-center overflow-hidden"
          >
             <div className="w-full h-full bg-gradient-to-tr from-black/10 to-white/5" />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6 bg-white/80 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl border border-white/60">
        <h2 className="text-xl font-black text-stone-700 tracking-tighter uppercase">Cairn</h2>
        <p className="text-xs text-stone-400 text-center font-bold tracking-widest uppercase mb-2">Finding balance in gravity.</p>
        <div className="flex gap-4">
          <button 
            onClick={addPebble}
            className="px-8 py-3 bg-stone-800 text-white rounded-full font-black text-[10px] tracking-[0.3em] uppercase hover:bg-stone-700 transition active:scale-95 shadow-xl"
          >
            STACK
          </button>
          <button 
            onClick={clear}
            className="px-8 py-3 bg-white text-stone-400 border border-stone-100 rounded-full font-black text-[10px] tracking-[0.3em] uppercase hover:bg-stone-50 transition shadow-lg"
          >
            RESET
          </button>
        </div>
      </div>
      
      <div className="absolute top-1/3 left-0 w-full text-center pointer-events-none">
        <span className="text-stone-200 text-9xl font-black uppercase tracking-tighter opacity-20">Stone</span>
      </div>
    </div>
  );
};

export default PebbleStack;