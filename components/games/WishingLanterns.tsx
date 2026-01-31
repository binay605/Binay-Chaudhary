import React, { useState, useEffect } from 'react';

interface Lantern {
  id: number;
  x: number;
  y: number;
  text: string;
  speed: number;
}

const WishingLanterns: React.FC = () => {
  const [lanterns, setLanterns] = useState<Lantern[]>([]);
  const [wish, setWish] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setLanterns(prev => prev.map(l => ({
        ...l,
        y: l.y - l.speed,
        x: l.x + Math.sin(l.y / 50) * 0.5
      })).filter(l => l.y > -200));
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const release = () => {
    if (!wish.trim()) return;
    const newLantern = {
      id: Date.now(),
      x: 20 + Math.random() * 60,
      y: 100,
      text: wish,
      speed: 0.1 + Math.random() * 0.2
    };
    setLanterns([...lanterns, newLantern]);
    setWish('');
  };

  return (
    <div className="h-full w-full bg-slate-950 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Night Sky with stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div 
            key={i} 
            className="absolute w-1 h-1 bg-white rounded-full opacity-20"
            style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <div className="w-full h-full relative pointer-events-none">
        {lanterns.map(l => (
          <div 
            key={l.id}
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
            className="absolute -translate-x-1/2 flex flex-col items-center animate-in fade-in duration-1000"
          >
            <div className="w-16 h-20 bg-orange-400 rounded-t-2xl shadow-[0_0_30px_#fb923c] flex items-center justify-center p-2 text-center">
               <span className="text-[10px] text-orange-900 font-bold leading-tight line-clamp-3">{l.text}</span>
            </div>
            <div className="w-4 h-2 bg-orange-600 rounded-full blur-sm -mt-1" />
          </div>
        ))}
      </div>

      <div className="mt-auto mb-12 z-10 w-full max-w-sm px-6">
        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-3xl border border-white/20 shadow-2xl">
          <h2 className="text-orange-200 font-bold mb-4 text-center">Your Secret Wish</h2>
          <input 
            type="text" 
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="What do you seek?"
            className="w-full bg-white/5 border-none text-white p-4 rounded-2xl focus:ring-2 ring-orange-400/50 mb-4 text-center"
          />
          <button 
            onClick={release}
            className="w-full bg-orange-500 text-white font-bold py-3 rounded-2xl hover:bg-orange-400 transition shadow-lg active:scale-95"
          >
            RELEASE TO THE STARS
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishingLanterns;