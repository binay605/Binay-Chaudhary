import React, { useState, useRef, useEffect } from 'react';

const ConstellationHarp: React.FC = () => {
  const [stars, setStars] = useState<{x: number, y: number, id: number}[]>([]);
  const [lines, setLines] = useState<{from: number, to: number}[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playChord = (freq: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    [1, 1.25, 1.5].forEach(m => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * m, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 2);
    });
  };

  const addStar = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    const newStar = { x, y, id: Date.now() };
    if (stars.length > 0) {
      setLines([...lines, { from: stars[stars.length-1].id, to: newStar.id }]);
      playChord(200 + (y / rect.height) * 600);
    }
    setStars([...stars, newStar]);
  };

  return (
    <div className="h-full w-full bg-blue-950 overflow-hidden relative" onClick={addStar}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {lines.map((l, i) => {
          const s1 = stars.find(s => s.id === l.from);
          const s2 = stars.find(s => s.id === l.to);
          if (!s1 || !s2) return null;
          return (
            <line key={i} x1={s1.x} y1={s1.y} x2={s2.x} y2={s2.y} stroke="rgba(255,255,255,0.2)" strokeWidth="1" className="animate-pulse" />
          );
        })}
      </svg>
      {stars.map(s => (
        <div key={s.id} style={{ left: s.x, top: s.y }} className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] -translate-x-1/2 -translate-y-1/2" />
      ))}
      <div className="absolute top-8 w-full text-center pointer-events-none text-blue-300 opacity-60">
        <h2 className="text-xl font-bold uppercase tracking-widest">Astra Harp</h2>
        <p className="text-xs italic">Map the myths between the lights.</p>
      </div>
    </div>
  );
};

export default ConstellationHarp;