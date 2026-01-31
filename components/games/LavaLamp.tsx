
import React from 'react';

const LavaLamp: React.FC = () => {
  const blobs = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    delay: `${Math.random() * 10}s`,
    duration: `${15 + Math.random() * 10}s`,
    left: `${10 + Math.random() * 80}%`,
    size: `${100 + Math.random() * 150}px`,
    color: ['#fb923c', '#f87171', '#facc15', '#f472b6'][Math.floor(Math.random() * 4)]
  }));

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative flex flex-col items-center">
      <div className="w-full max-w-sm h-full relative overflow-hidden bg-gradient-to-t from-orange-950 to-slate-900 border-x-4 border-slate-800">
        {/* Metabal filter for CSS */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <filter id="lava">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="lava" />
            <feBlend in="SourceGraphic" in2="lava" />
          </filter>
        </svg>

        <div className="h-full w-full" style={{ filter: 'url(#lava)' }}>
          {blobs.map(blob => (
            <div
              key={blob.id}
              className="absolute rounded-full animate-float-lava"
              style={{
                left: blob.left,
                width: blob.size,
                height: blob.size,
                backgroundColor: blob.color,
                animationDelay: blob.delay,
                animationDuration: blob.duration,
                bottom: '-20%'
              }}
            />
          ))}
          <div className="absolute bottom-0 w-full h-32 bg-orange-600 blur-2xl opacity-40"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes float-lava {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-80vh) scale(1.2); }
          100% { transform: translateY(0) scale(1); }
        }
        .animate-float-lava {
          animation-name: float-lava;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>

      <div className="absolute bottom-8 w-full text-center pointer-events-none text-slate-500 font-bold tracking-widest text-xs uppercase">
        Eternal motion.
      </div>
    </div>
  );
};

export default LavaLamp;
