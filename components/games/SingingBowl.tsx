import React, { useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const SingingBowl: React.FC = () => {
  const [vibrating, setVibrating] = useState(false);
  const { playChime, triggerHaptic } = useZenFeedback();

  const playOhm = () => {
    const frequencies = [220, 277, 330, 440]; // F# meditative minor
    frequencies.forEach((f, i) => {
      playChime(f, 'sine', 6, 0.04);
    });
    
    // Simulate complex vibration with haptic pulse
    triggerHaptic([30, 50, 30, 50, 30, 100, 20]);
    setVibrating(true);
    setTimeout(() => setVibrating(false), 3000);
  };

  return (
    <div className="h-full w-full bg-amber-50 flex flex-col items-center justify-center p-8 game-transition-enter">
      <div className="text-center mb-12 animate-zen-float">
        <h2 className="text-3xl font-black text-amber-900 tracking-tighter uppercase mb-2">The Resonance</h2>
        <div className="w-12 h-1 bg-amber-200 mx-auto rounded-full" />
      </div>
      
      <div 
        onClick={playOhm}
        className={`
          relative w-72 h-72 cursor-pointer transition-all duration-700
          ${vibrating ? 'scale-110 shadow-[0_0_100px_rgba(251,191,36,0.3)]' : 'hover:scale-105 shadow-xl'}
        `}
      >
        <div className={`
          absolute inset-0 bg-amber-400 rounded-full border-[14px] border-amber-600 shadow-2xl
          flex items-center justify-center
          ${vibrating ? 'animate-ping opacity-20' : 'opacity-100'}
        `}></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-600/30 to-transparent rounded-full pointer-events-none" />
        <div className={`
            absolute inset-6 bg-amber-300 rounded-full border-[8px] border-amber-500 shadow-inner flex items-center justify-center
            transition-transform duration-[3000ms] ${vibrating ? 'scale-95' : 'scale-100'}
        `}>
          <span className={`text-6xl transition-opacity duration-1000 ${vibrating ? 'opacity-40' : 'opacity-100'}`}>🕉️</span>
        </div>
      </div>

      <p className="mt-16 text-amber-800/60 text-center max-w-sm italic font-medium leading-relaxed">
        "Strike the bell of your soul. Let the sound wash away the noise of the world."
      </p>

      <div className="mt-10 flex gap-3">
        {Array.from({length: 5}).map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full bg-amber-300 transition-all duration-1000 ${vibrating ? 'scale-150 animate-pulse' : 'scale-100 opacity-30'}`} 
            style={{animationDelay: `${i*0.15}s`}} 
          />
        ))}
      </div>
    </div>
  );
};

export default SingingBowl;