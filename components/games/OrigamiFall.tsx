import React, { useState, useEffect } from 'react';

interface Crane {
  id: number;
  x: number;
  y: number;
  rotation: number;
  speed: number;
  color: string;
}

const OrigamiFall: React.FC = () => {
  const [cranes, setCranes] = useState<Crane[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCranes(prev => {
        const next = prev.map(c => ({
          ...c,
          y: c.y + c.speed,
          rotation: c.rotation + 0.5
        })).filter(c => c.y < 110);

        if (Math.random() > 0.9 && next.length < 15) {
          next.push({
            id: Date.now(),
            x: Math.random() * 90 + 5,
            y: -10,
            rotation: Math.random() * 360,
            speed: 0.1 + Math.random() * 0.3,
            color: ['#f8fafc', '#fef2f2', '#f0f9ff', '#f0fdf4'][Math.floor(Math.random() * 4)]
          });
        }
        return next;
      });
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const catchCrane = (id: number) => {
    setCranes(prev => prev.map(c => c.id === id ? { ...c, y: -100, speed: 2 } : c));
  };

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white to-slate-100" />
      {cranes.map(c => (
        <div
          key={c.id}
          onClick={() => catchCrane(c.id)}
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            transform: `translate(-50%, -50%) rotate(${c.rotation}deg)`,
            backgroundColor: c.color,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%, 20% 50%, 50% 20%, 80% 50%, 50% 80%, 20% 50%)'
          }}
          className="absolute w-12 h-12 shadow-md cursor-pointer transition-all active:scale-150"
        />
      ))}
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-400">
        <h2 className="text-xl font-bold uppercase tracking-widest">Folded Wishes</h2>
        <p className="text-sm italic">Tap to release a crane back into the sky.</p>
      </div>
    </div>
  );
};

export default OrigamiFall;