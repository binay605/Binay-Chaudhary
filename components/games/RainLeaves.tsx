
import React, { useState } from 'react';

const RainLeaves: React.FC = () => {
  const [sway, setSway] = useState<number | null>(null);

  const shake = (i: number) => {
    setSway(i);
    setTimeout(() => setSway(null), 1000);
  };

  return (
    <div className="h-full w-full bg-green-50 flex items-center justify-center gap-12 p-12 overflow-hidden flex-wrap">
      {Array.from({ length: 15 }).map((_, i) => (
        <div 
          key={i}
          onClick={() => shake(i)}
          style={{ 
            transition: 'transform 0.5s ease-in-out',
            transform: sway === i ? 'rotate(20deg) scale(1.1)' : 'rotate(0deg)'
          }}
          className="w-24 h-32 bg-green-600 rounded-[5%_95%_10%_90%/10%_90%_5%_95%] shadow-md cursor-pointer hover:bg-green-500 relative"
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
             <div className="w-1 h-full bg-green-900" />
          </div>
        </div>
      ))}
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-green-800 text-2xl font-bold uppercase tracking-widest">Shaking the Storm</h2>
        <p className="text-green-600/60 mt-2">Tap the leaves to release the collected rain.</p>
      </div>
    </div>
  );
};

export default RainLeaves;
