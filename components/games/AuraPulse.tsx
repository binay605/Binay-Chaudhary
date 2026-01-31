import React, { useState, useEffect } from 'react';

const AuraPulse: React.FC = () => {
  const [hue, setHue] = useState(200);

  useEffect(() => {
    const interval = setInterval(() => {
      setHue(h => (h + 0.5) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="h-full w-full flex flex-col items-center justify-center transition-colors duration-1000 overflow-hidden"
      style={{ background: `radial-gradient(circle at center, hsl(${hue}, 70%, 90%), hsl(${hue}, 70%, 60%))` }}
    >
      <div className="relative flex items-center justify-center">
        {/* Breathing Halo */}
        <div 
          className="absolute rounded-full animate-ping opacity-20 border-8 border-white"
          style={{ width: '300px', height: '300px', animationDuration: '8s' }}
        />
        
        <div className="w-48 h-48 bg-white/30 backdrop-blur-xl rounded-full shadow-2xl flex flex-col items-center justify-center border border-white/40">
           <span className="text-white text-lg font-bold tracking-widest uppercase animate-pulse">Pulse</span>
        </div>
      </div>

      <div className="mt-24 text-center max-w-sm px-8">
        <h2 className="text-2xl font-bold text-white shadow-sm mb-4">Chromotherapy</h2>
        <p className="text-white/80 leading-relaxed font-medium">
          Let the colors wash over you. Blue for calm, green for healing, purple for introspection.
        </p>
      </div>

      <div className="fixed bottom-12 flex gap-4">
        {[200, 140, 280, 20].map(h => (
          <button 
            key={h}
            onClick={() => setHue(h)}
            className="w-10 h-10 rounded-full border-2 border-white shadow-lg transition-transform hover:scale-110"
            style={{ backgroundColor: `hsl(${h}, 70%, 60%)` }}
          />
        ))}
      </div>
    </div>
  );
};

export default AuraPulse;