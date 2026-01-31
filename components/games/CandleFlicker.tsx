
import React from 'react';

const CandleFlicker: React.FC = () => {
  return (
    <div className="h-full w-full bg-neutral-950 flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="relative flex flex-col items-center">
        {/* Flame */}
        <div className="relative w-12 h-20 animate-flicker">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-12 bg-orange-400 rounded-full blur-[4px]" />
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-8 bg-yellow-200 rounded-full blur-[2px]" />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-2 h-4 bg-white rounded-full" />
        </div>
        {/* Wick */}
        <div className="w-1 h-4 bg-neutral-800" />
        {/* Candle Body */}
        <div className="w-16 h-48 bg-neutral-200 rounded-sm shadow-xl" />
        {/* Light Glow */}
        <div className="absolute top-0 w-64 h-64 bg-orange-500/20 rounded-full blur-[80px] -z-10 animate-pulse" />
      </div>

      <style>{`
        @keyframes flicker {
          0%, 100% { transform: scale(1) skewX(0deg); }
          25% { transform: scale(1.05) skewX(2deg); }
          50% { transform: scale(0.95) skewX(-1deg); }
          75% { transform: scale(1.1) skewX(3deg); }
        }
        .animate-flicker {
          animation: flicker 0.2s infinite ease-in-out;
        }
      `}</style>

      <div className="mt-24 text-center">
        <h2 className="text-neutral-500 text-xl font-bold uppercase tracking-[1em]">Trataka</h2>
        <p className="text-neutral-700 text-xs mt-4 italic max-w-xs">Gaze steadily at the flame. Let all other thoughts burn away.</p>
      </div>
    </div>
  );
};

export default CandleFlicker;
