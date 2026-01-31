
import React, { useState } from 'react';

const PaperPlane: React.FC = () => {
  const [flying, setFlying] = useState(false);
  const [path, setPath] = useState(0);

  const release = () => {
    if (flying) return;
    setFlying(true);
    setPath(Math.random() * 360);
    setTimeout(() => setFlying(false), 3000);
  };

  return (
    <div className="h-full w-full bg-white flex flex-col items-center justify-center p-12 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white" />
      
      <div 
        onClick={release}
        className={`w-32 h-32 cursor-pointer transition-all duration-[3000ms] ease-out ${flying ? 'translate-x-[500px] -translate-y-[500px] scale-0 opacity-0' : 'hover:scale-110'}`}
        style={{ transform: flying ? `translate(500px, -500px) rotate(${path}deg) scale(0)` : 'none' }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
          <path d="M0,50 L100,0 L100,100 L0,50 Z" fill="#e2e8f0" />
          <path d="M0,50 L100,50 L100,70 L0,50 Z" fill="#cbd5e1" />
          <path d="M100,0 L100,100 L70,50 Z" fill="#f8fafc" />
        </svg>
      </div>

      <div className="mt-32 text-center max-w-sm z-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">The Paper Voyager</h2>
        <p className="text-slate-500">Tap the plane to release your intentions. Watch them carry through the sky.</p>
        <button 
          onClick={release}
          disabled={flying}
          className={`mt-8 px-8 py-3 rounded-full font-bold shadow-lg transition ${flying ? 'bg-slate-200 text-slate-400' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
        >
          {flying ? 'VOYAGING...' : 'RELEASE PLANE'}
        </button>
      </div>
      
      {/* Gentle wind lines */}
      <div className="absolute right-0 top-1/4 w-32 h-1 bg-slate-100 rounded-full animate-pulse" />
      <div className="absolute right-12 top-1/2 w-48 h-1 bg-slate-100 rounded-full animate-pulse delay-700" />
    </div>
  );
};

export default PaperPlane;
