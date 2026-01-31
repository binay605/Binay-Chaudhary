import React, { useState, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const LotusBloom: React.FC = () => {
  const [scale, setScale] = useState(0.5);
  const [petals, setPetals] = useState(12);
  const { playChime, triggerHaptic } = useZenFeedback();

  const bloom = () => {
    setScale(prev => Math.min(prev + 0.15, 1.8));
    setPetals(prev => (prev < 32 ? prev + 1 : prev));
    
    // Resonant opening sound
    playChime(150 + scale * 50, 'sine', 4, 0.1);
    playChime(300 + scale * 100, 'sine', 3, 0.05);
    triggerHaptic([10, 5, 10]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setScale(prev => Math.max(0.5, prev - 0.01));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full bg-pink-50/40 flex flex-col items-center justify-center p-8 transition-colors duration-1000 overflow-hidden game-transition-enter">
      <div className="relative w-80 h-80 flex items-center justify-center cursor-pointer group" onClick={bloom}>
        {/* Ripples */}
        <div className="absolute w-full h-full rounded-full border-2 border-pink-200 animate-ping opacity-10"></div>
        
        {/* Lotus */}
        <div 
          style={{ 
              transform: `scale(${scale})`, 
              transition: 'transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)' 
          }}
          className="relative"
        >
          {Array.from({ length: petals }).map((_, i) => (
            <div
              key={i}
              style={{ 
                transform: `rotate(${(360 / petals) * i}deg) translateY(-65px)`,
                backgroundColor: `hsl(330, 85%, ${80 - (i % 8) * 3}%)`,
                opacity: 0.8
              }}
              className="absolute w-28 h-44 rounded-[50%_50%_50%_50%/70%_70%_30%_30%] shadow-2xl border border-pink-100/50"
            />
          ))}
          <div className="w-24 h-24 bg-yellow-400 rounded-full z-10 relative shadow-[0_0_50px_rgba(251,191,36,0.6)] animate-pulse border-4 border-yellow-100" />
        </div>
      </div>

      <div className="mt-32 text-center max-w-sm">
        <h2 className="text-pink-900 text-3xl font-black uppercase tracking-[0.3em]">Expansion</h2>
        <p className="text-pink-700/40 text-[10px] font-bold uppercase tracking-widest mt-4">Nurture the heart... Breathe with the bloom.</p>
      </div>
    </div>
  );
};

export default LotusBloom;