import React, { useState, useCallback } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const BubblePop: React.FC = () => {
  const { playChime, triggerHaptic } = useZenFeedback();
  const [bubbles, setBubbles] = useState(Array.from({ length: 48 }, (_, i) => ({ 
    id: i, 
    popped: false,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 5
  })));

  const pop = useCallback((id: number) => {
    setBubbles(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    playChime(800 + Math.random() * 200, 'sine', 0.1, 0.2, true);
  }, [playChime]);

  const reset = () => {
    setBubbles(prev => prev.map(b => ({ ...b, popped: false })));
    playChime(400, 'triangle', 0.4, 0.1);
    triggerHaptic([20, 10, 20]);
  };

  return (
    <div className="h-full w-full bg-blue-50/30 flex flex-col items-center justify-center p-4 game-transition-enter">
      <div className="mb-10 z-10">
        <button 
          onClick={reset}
          className="bg-white/80 backdrop-blur-sm px-8 py-3 rounded-full shadow-lg text-blue-600 font-bold hover:shadow-xl hover:scale-105 transition-all active:scale-95 border border-blue-100"
        >
          Reset Sheet
        </button>
      </div>
      
      <div className="grid grid-cols-6 sm:grid-cols-8 gap-4 max-w-2xl bg-white/60 p-8 rounded-[3rem] shadow-2xl border border-white/80 backdrop-blur-md">
        {bubbles.map(bubble => (
          <div
            key={bubble.id}
            onClick={() => !bubble.popped && pop(bubble.id)}
            style={{ 
                animation: !bubble.popped ? `zen-float ${bubble.duration}s ease-in-out ${bubble.delay}s infinite` : 'none',
            }}
            className={`
              w-12 h-12 rounded-full cursor-pointer transition-all duration-500 transform
              ${bubble.popped 
                ? 'bg-blue-50/40 shadow-inner scale-90 border border-blue-200/20 opacity-40' 
                : 'bg-white shadow-[0_10px_20px_rgba(59,130,246,0.15)] border-t-2 border-white hover:scale-110 active:scale-75'}
            `}
          >
            {!bubble.popped && (
              <div className="w-full h-full rounded-full bg-gradient-to-br from-white via-blue-50/10 to-blue-100/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-2 left-2 w-3 h-3 bg-white/60 rounded-full blur-[1px]" />
                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-white/20 rounded-full blur-[0.5px]" />
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-blue-400 text-sm font-medium animate-pulse text-center">
        Tap with intent. Listen to the snap of clarity.
      </div>
    </div>
  );
};

export default BubblePop;