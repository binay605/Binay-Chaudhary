import React, { useState, useRef, useEffect } from 'react';

const AutumnSweep: React.FC = () => {
  const [leaves, setLeaves] = useState(Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    r: Math.random() * 360,
    type: Math.floor(Math.random() * 3),
    color: ['#c2410c', '#b45309', '#854d0e'][Math.floor(Math.random() * 3)],
    cleared: false
  })));

  const sweep = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX || (e.touches && e.touches[0].clientX)) - rect.left) / rect.width * 100;
    const my = ((e.clientY || (e.touches && e.touches[0].clientY)) - rect.top) / rect.height * 100;

    setLeaves(prev => prev.map(l => {
      const dx = mx - l.x;
      const dy = my - l.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 15) return { ...l, cleared: true };
      return l;
    }));
  };

  return (
    <div className="h-full w-full bg-stone-300 overflow-hidden relative cursor-crosshair" onMouseMove={sweep} onTouchMove={sweep}>
      {/* Stone Path beneath */}
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-40">
        {Array.from({length: 10}).map((_, i) => (
          <div key={i} className="w-48 h-24 bg-stone-500 rounded-full my-2 rotate-12" />
        ))}
      </div>

      {leaves.map(l => !l.cleared && (
        <div
          key={l.id}
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            backgroundColor: l.color,
            transform: `translate(-50%, -50%) rotate(${l.r}deg)`,
            clipPath: l.type === 0 
              ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' 
              : 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
          }}
          className="absolute w-8 h-10 shadow-sm transition-opacity duration-300"
        />
      ))}

      <div className="absolute top-8 w-full text-center pointer-events-none">
        <h2 className="text-stone-700 text-2xl font-bold uppercase tracking-widest">Seasonal Shift</h2>
        <p className="text-stone-600/60 text-sm mt-2">Clear the path for new beginnings.</p>
      </div>
    </div>
  );
};

export default AutumnSweep;