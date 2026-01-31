
import React, { useState } from 'react';

const MoonPhase: React.FC = () => {
  const [phase, setPhase] = useState(0); // 0 to 100

  const handleScroll = (e: React.WheelEvent) => {
    setPhase(p => Math.min(100, Math.max(0, p + (e.deltaY > 0 ? 5 : -5))));
  };

  return (
    <div 
      onWheel={handleScroll}
      className="h-full w-full bg-black flex flex-col items-center justify-center p-8 overflow-hidden relative"
    >
      <div className="relative w-64 h-64">
        {/* Full Moon Base */}
        <div className="absolute inset-0 bg-yellow-100 rounded-full shadow-[0_0_80px_rgba(254,252,232,0.3)]" />
        
        {/* Shadow Overlay */}
        <div 
          className="absolute inset-0 bg-black rounded-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${phase}%)` }}
        />
        
        {/* Craters (optional for detail) */}
        <div className="absolute top-1/4 left-1/3 w-8 h-8 bg-yellow-200/40 rounded-full blur-[2px]" />
        <div className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-yellow-200/40 rounded-full blur-[3px]" />
      </div>

      <div className="mt-24 text-center">
        <h2 className="text-yellow-100 text-2xl font-bold tracking-widest uppercase">The Lunar Cycle</h2>
        <p className="text-yellow-100/40 text-sm mt-4 italic">Swipe or scroll to shift the tides of time.</p>
        <input 
          type="range"
          min="0"
          max="100"
          value={phase}
          onChange={(e) => setPhase(parseInt(e.target.value))}
          className="mt-8 w-64 accent-yellow-100"
        />
      </div>

      {/* Background stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <div 
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20"
          style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
        />
      ))}
    </div>
  );
};

export default MoonPhase;
