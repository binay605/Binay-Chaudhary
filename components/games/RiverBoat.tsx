
import React, { useState } from 'react';

const RiverBoat: React.FC = () => {
  const [pos, setPos] = useState(50);

  return (
    <div className="h-full w-full bg-blue-50 flex flex-col items-center justify-center p-8 overflow-hidden relative">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-64 bg-blue-400/20 shadow-inner flex flex-col justify-around overflow-hidden">
         {Array.from({ length: 4 }).map((_, i) => (
           <div key={i} className="h-1 bg-blue-300/30 w-full animate-flow" style={{ animationDelay: `${i*0.5}s`, animationDuration: '3s' }} />
         ))}
      </div>

      <div 
        className="relative w-32 h-16 transition-all duration-300 ease-out"
        style={{ transform: `translateX(${(pos - 50) * 10}px)` }}
      >
        <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-lg">
           <path d="M10,40 L90,40 L100,10 L0,10 Z" fill="#fff" />
           <path d="M45,10 L45,-30 L75,-10 Z" fill="#cbd5e1" />
        </svg>
      </div>

      <div className="mt-32 w-full max-w-xs">
        <input 
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(parseInt(e.target.value))}
          className="w-full h-2 bg-blue-200 rounded-full appearance-none cursor-pointer accent-blue-600"
        />
        <p className="text-blue-400 text-center text-xs mt-4 uppercase tracking-widest font-bold">Navigate the Current</p>
      </div>

      <style>{`
        @keyframes flow {
          from { transform: translateX(-100%); }
          to { transform: translateX(100%); }
        }
        .animate-flow {
          animation: flow linear infinite;
        }
      `}</style>
    </div>
  );
};

export default RiverBoat;
