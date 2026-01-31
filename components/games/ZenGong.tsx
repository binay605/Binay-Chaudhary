import React, { useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const ZenGong: React.FC = () => {
  const [active, setActive] = useState(false);
  const { playChime, triggerHaptic } = useZenFeedback();

  const strike = () => {
    // Heavy gong tone
    playChime(110, 'sine', 7, 0.4);
    playChime(82, 'sine', 6, 0.2);
    
    triggerHaptic([50, 10, 50]);
    setActive(true);
    setTimeout(() => setActive(false), 800);
  };

  return (
    <div className="h-full w-full bg-orange-50/20 flex flex-col items-center justify-center p-8 overflow-hidden game-transition-enter">
      <div 
        onClick={strike}
        className={`
            relative w-80 h-80 rounded-full border-[18px] border-amber-900 bg-gradient-to-br from-amber-600 to-amber-800 shadow-2xl 
            flex items-center justify-center cursor-pointer transition-all duration-300
            ${active ? 'scale-110 shadow-[0_0_120px_rgba(146,64,14,0.4)]' : 'hover:scale-105 active:scale-95'}
        `}
      >
        <div className="w-24 h-24 bg-amber-900/40 rounded-full border-4 border-amber-950/20 flex items-center justify-center">
            <div className="w-12 h-12 bg-amber-900/60 rounded-full blur-[2px]" />
        </div>
        
        {/* Surface texture marks */}
        {Array.from({length: 6}).map((_, i) => (
            <div 
                key={i} 
                className="absolute w-2 h-2 bg-black/10 rounded-full"
                style={{
                    transform: `rotate(${i * 60}deg) translateY(-100px)`
                }}
            />
        ))}
      </div>
      
      <div className="mt-24 text-center group">
        <h2 className="text-amber-950 text-3xl font-black uppercase tracking-[0.4em] transition-all duration-500 group-hover:tracking-[0.6em]">Stillness</h2>
        <p className="text-amber-800/40 mt-6 max-w-xs mx-auto text-sm font-bold uppercase tracking-widest leading-loose">
            One strike for the morning.<br/>One strike for the rest.
        </p>
      </div>

      {active && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[500px] h-[500px] border-8 border-amber-400/30 rounded-full animate-ping" />
          <div className="absolute inset-0 backdrop-blur-[2px] animate-out fade-out duration-1000" />
        </div>
      )}
    </div>
  );
};

export default ZenGong;