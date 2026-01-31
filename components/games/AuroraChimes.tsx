import React, { useState, useRef, useEffect } from 'react';

const AuroraChimes: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [activeRibbon, setActiveRibbon] = useState<number | null>(null);

  const ribbons = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    freq: 110 + i * 27.5, // Natural musical scale-ish
    color: `hsla(${120 + i * 20}, 70%, 50%, 0.4)`
  }));

  const playChime = (freq: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 3);
  };

  const handleTouch = (id: number, freq: number) => {
    setActiveRibbon(id);
    playChime(freq);
    setTimeout(() => setActiveRibbon(null), 1000);
  };

  return (
    <div className="h-full w-full bg-slate-950 flex overflow-hidden relative">
      {ribbons.map(r => (
        <div
          key={r.id}
          onMouseEnter={() => handleTouch(r.id, r.freq)}
          onClick={() => handleTouch(r.id, r.freq)}
          style={{
            backgroundColor: r.color,
            filter: `blur(${activeRibbon === r.id ? '40px' : '20px'})`,
            transform: `scaleX(${activeRibbon === r.id ? 2 : 1})`,
            transition: 'all 0.5s ease-out'
          }}
          className="flex-1 h-full cursor-pointer border-x border-white/5 opacity-30"
        />
      ))}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <h2 className="text-emerald-300 text-5xl font-black uppercase tracking-[1em] opacity-10 rotate-90 md:rotate-0">Aurora</h2>
      </div>
      <div className="absolute bottom-8 w-full text-center pointer-events-none text-emerald-400/40 text-xs font-bold uppercase tracking-widest">
        Sweep the ribbons to sing.
      </div>
    </div>
  );
};

export default AuroraChimes;