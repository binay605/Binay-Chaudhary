
import React, { useState } from 'react';

const PolarizedLight: React.FC = () => {
  const [rotation, setRotation] = useState(0);

  return (
    <div className="h-full w-full bg-slate-900 flex flex-col items-center justify-center p-8 overflow-hidden relative">
      <div 
        className="relative w-80 h-80 cursor-pointer transition-transform duration-[2000ms]"
        onClick={() => setRotation(r => r + 90)}
      >
        {/* Layered crystalline shapes */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute inset-0 border border-white/10 mix-blend-screen transition-all duration-1000"
            style={{
              transform: `rotate(${rotation + (i * 30)}deg) scale(${0.5 + (i * 0.1)})`,
              backgroundColor: `hsla(${rotation + (i * 45)}, 70%, 50%, 0.1)`,
              borderRadius: i % 2 === 0 ? '0%' : '50%',
              backdropFilter: `hue-rotate(${rotation}deg)`
            }}
          />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-4 h-4 bg-white rounded-full shadow-[0_0_20px_white]"></div>
        </div>
      </div>
      
      <div className="mt-16 text-center text-indigo-300">
        <h2 className="text-xl font-bold tracking-widest uppercase">Crystal Lattice</h2>
        <p className="text-sm opacity-50 mt-2">Tap the prism to rotate the polarization of reality.</p>
      </div>
    </div>
  );
};

export default PolarizedLight;
