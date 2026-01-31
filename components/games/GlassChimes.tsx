import React, { useState, useRef } from 'react';

const GlassChimes: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [active, setActive] = useState<number | null>(null);

  const playGlass = (freq: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1);
  };

  const chimes = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    freq: 1000 + i * 200,
    x: 10 + i * 6
  }));

  const handleTouch = (id: number, freq: number) => {
    setActive(id);
    playGlass(freq);
    setTimeout(() => setActive(null), 300);
  };

  return (
    <div className="h-full w-full bg-cyan-50 flex items-start justify-center gap-2 p-12 overflow-hidden relative">
      {chimes.map(c => (
        <div
          key={c.id}
          onMouseEnter={() => handleTouch(c.id, c.freq)}
          onClick={() => handleTouch(c.id, c.freq)}
          style={{ 
            height: `${40 + (c.id % 5) * 10}%`,
            transition: 'all 0.2s ease-out'
          }}
          className={`w-2 bg-cyan-200/40 rounded-full cursor-pointer border-x border-white/50 ${active === c.id ? 'scale-y-110 bg-cyan-400' : ''}`}
        />
      ))}
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-cyan-800/20 font-black uppercase tracking-[1em] text-4xl">
        Delicate
      </div>
    </div>
  );
};

export default GlassChimes;