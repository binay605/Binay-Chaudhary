import React, { useState, useEffect } from 'react';

const ZenMarble: React.FC = () => {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [target, setTarget] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const interval = setInterval(() => {
      setPos(p => ({
        x: p.x + (target.x - p.x) * 0.05,
        y: p.y + (target.y - p.y) * 0.05
      }));
    }, 16);
    return () => clearInterval(interval);
  }, [target]);

  const handleMove = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX || e.touches[0].clientX) - rect.left) / rect.width * 100;
    const y = ((e.clientY || e.touches[0].clientY) - rect.top) / rect.height * 100;
    setTarget({ x, y });
  };

  return (
    <div className="h-full w-full bg-stone-200 overflow-hidden relative cursor-none" onMouseMove={handleMove} onTouchMove={handleMove}>
       {/* Background "Sand" texture */}
       <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:10px_10px]" />
       
       {/* Groove left behind */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <circle cx={`${pos.x}%`} cy={`${pos.y}%`} r="30" fill="rgba(0,0,0,0.05)" />
       </svg>

       <div 
        style={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`,
          transform: 'translate(-50%, -50%)',
          boxShadow: 'inset -10px -10px 20px rgba(0,0,0,0.5), 15px 15px 30px rgba(0,0,0,0.3)'
        }}
        className="absolute w-24 h-24 bg-stone-500 rounded-full flex items-center justify-center border-2 border-stone-600 transition-all"
       >
         <div className="w-16 h-16 bg-gradient-to-br from-white/20 to-transparent rounded-full" />
       </div>

       <div className="absolute bottom-12 w-full text-center pointer-events-none text-stone-400 font-bold uppercase tracking-widest text-xs">
         Carry the weight through the stillness.
       </div>
    </div>
  );
};

export default ZenMarble;