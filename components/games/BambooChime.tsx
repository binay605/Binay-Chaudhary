import React, { useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const BambooChime: React.FC = () => {
  const stalks = 12;
  const [swayStates, setSwayStates] = useState(Array(stalks).fill(false));
  const { playNoise, playChime, triggerHaptic } = useZenFeedback();

  const clack = (index: number) => {
    const next = [...swayStates];
    next[index] = true;
    setSwayStates(next);
    
    // Hollow wood sound
    playNoise(0.2, 800 + index * 50, 0.1);
    playChime(100 + index * 40, 'triangle', 0.3, 0.05);
    triggerHaptic(5);

    setTimeout(() => {
      const back = [...next];
      back[index] = false;
      setSwayStates(back);
    }, 1200);
  };

  return (
    <div className="h-full w-full bg-emerald-50 flex items-end justify-center gap-2 md:gap-6 p-8 md:p-24 overflow-hidden relative game-transition-enter">
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#065f46_1px,transparent_1px)] [background-size:32px_32px]" />
      
      {Array.from({ length: stalks }).map((_, i) => (
        <div
          key={i}
          onClick={() => clack(i)}
          onMouseEnter={() => clack(i)}
          style={{ 
            height: `${65 + Math.sin(i)*15}%`,
            transition: 'transform 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            transform: swayStates[i] ? `rotate(${(i % 2 === 0 ? 8 : -8)}deg)` : 'rotate(0deg)'
          }}
          className="w-6 md:w-10 cursor-pointer relative group origin-bottom"
        >
          {/* Bamboo segments */}
          <div className="h-full flex flex-col gap-1 border-x-2 border-emerald-900/10">
            {Array.from({ length: 8 }).map((_, j) => (
              <div 
                key={j} 
                className={`flex-1 bg-emerald-700/90 rounded-sm border-b-4 border-emerald-900/20 group-hover:bg-emerald-600 transition-colors shadow-inner`}
              />
            ))}
          </div>
          {/* Decorative leaves */}
          <div className="absolute top-1/4 -left-6 w-10 h-3 bg-emerald-400 rounded-full rotate-[30deg] opacity-40 blur-[0.5px]"></div>
          <div className="absolute top-1/3 -right-8 w-12 h-4 bg-emerald-300 rounded-full -rotate-[15deg] opacity-30 blur-[0.5px]"></div>
        </div>
      ))}

      <div className="absolute top-16 left-0 w-full text-center pointer-events-none">
        <h2 className="text-emerald-900/40 text-4xl font-black uppercase tracking-[0.5em]">Resonance</h2>
        <p className="text-emerald-700/30 text-xs font-bold uppercase tracking-widest mt-4">Stir the stalks to hear the woods.</p>
      </div>
    </div>
  );
};

export default BambooChime;