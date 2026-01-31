import React, { useState } from 'react';

const PrismRefraction: React.FC = () => {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: any) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) / rect.width * 100;
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) / rect.height * 100;
    setPos({ x, y });
  };

  return (
    <div 
      className="h-full w-full bg-slate-900 overflow-hidden relative"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
      onMouseUp={() => setIsDragging(false)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* Light Ray Source */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/20 blur-sm" style={{ top: '20%' }} />
      <div className="absolute left-0 w-1/2 h-0.5 bg-white shadow-[0_0_10px_white]" style={{ top: '20%' }} />

      {/* Refracted Spectrum */}
      <div 
        className="absolute transition-all duration-100 ease-out"
        style={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`,
          width: '200vw',
          height: '100px',
          background: 'linear-gradient(to right, rgba(255,0,0,0.4), rgba(255,165,0,0.4), rgba(255,255,0,0.4), rgba(0,128,0,0.4), rgba(0,0,255,0.4), rgba(75,0,130,0.4), rgba(238,130,238,0.4))',
          transform: `translate(0, -50%) rotate(${pos.y * 0.5}deg)`,
          clipPath: 'polygon(0 50%, 100% 0, 100% 100%)',
          display: pos.y < 25 && pos.y > 15 ? 'block' : 'none'
        }}
      />

      {/* Prism Crystal */}
      <div
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
        style={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`,
          transform: 'translate(-50%, -50%) rotate(45deg)'
        }}
        className="absolute w-24 h-24 bg-white/10 border-2 border-white/40 backdrop-blur-md cursor-grab active:cursor-grabbing flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)]"
      >
        <div className="w-8 h-8 bg-white/20 rounded-sm" />
      </div>

      <div className="absolute bottom-12 w-full text-center pointer-events-none text-white/20 uppercase tracking-[0.5em] text-xs">
        Align the crystal with the light source.
      </div>
    </div>
  );
};

export default PrismRefraction;