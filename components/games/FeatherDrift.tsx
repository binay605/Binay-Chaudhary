import React, { useState, useEffect, useRef } from 'react';

const FeatherDrift: React.FC = () => {
  const [pos, setPos] = useState({ x: 50, y: 20 });
  const [vel, setVel] = useState({ x: 0, y: 0.1 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPos(p => {
        let newX = p.x + vel.x;
        let newY = p.y + vel.y;
        
        // Bounds
        if (newX < 5) newX = 5;
        if (newX > 95) newX = 95;
        if (newY > 90) newY = 90;
        
        return { x: newX, y: newY };
      });
      
      setVel(v => ({
        x: v.x * 0.98 + (Math.random() - 0.5) * 0.05,
        y: Math.min(v.y + 0.005, 0.4) // Gravity
      }));
      
      setRotation(r => r + vel.x * 5);
    }, 16);
    return () => clearInterval(interval);
  }, [vel]);

  const blow = () => {
    setVel(v => ({
      x: (Math.random() - 0.5) * 2,
      y: -1.5
    }));
  };

  return (
    <div className="h-full w-full bg-sky-50 flex flex-col items-center justify-center p-12 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white to-sky-100" />
      
      <div 
        onClick={blow}
        style={{ 
          left: `${pos.x}%`, 
          top: `${pos.y}%`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          transition: 'left 0.1s linear, top 0.1s linear'
        }}
        className="absolute w-24 h-12 cursor-pointer transition-transform"
      >
        <svg viewBox="0 0 100 40" className="w-full h-full drop-shadow-sm opacity-80">
          <path d="M0,20 Q50,0 100,20 Q50,40 0,20" fill="white" />
          <path d="M10,20 L90,20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="2,2" />
        </svg>
      </div>

      <div className="mt-auto text-center z-10 bg-white/40 backdrop-blur-md p-6 rounded-3xl border border-white/60">
        <h2 className="text-xl font-bold text-sky-800">Air Current</h2>
        <p className="text-sky-600 text-sm mt-2">Tap below the feather to send it dancing back up.</p>
        <button 
          onClick={blow}
          className="mt-6 px-8 py-2 bg-sky-500 text-white rounded-full font-bold shadow-lg hover:bg-sky-400 active:scale-95 transition"
        >
          GENTLE BREATH
        </button>
      </div>
    </div>
  );
};

export default FeatherDrift;