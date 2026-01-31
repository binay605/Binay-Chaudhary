import React, { useState, useRef, useEffect } from 'react';

const BellGarden: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [activeBell, setActiveBell] = useState<number | null>(null);

  const playChime = (freq: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 3);
  };

  const bells = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    freq: 200 + i * 150,
    x: 10 + i * 12,
    y: 20 + Math.random() * 40
  }));

  const strike = (id: number, freq: number) => {
    setActiveBell(id);
    playChime(freq);
    setTimeout(() => setActiveBell(null), 500);
  };

  return (
    <div className="h-full w-full bg-stone-100 flex flex-col items-center justify-center p-12 overflow-hidden relative">
      <div className="flex gap-8 items-end">
        {bells.map(b => (
          <div
            key={b.id}
            onClick={() => strike(b.id, b.freq)}
            onMouseEnter={() => strike(b.id, b.freq)}
            style={{ 
                height: `${b.y}%`,
                transition: 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
            className={`w-6 bg-stone-400 rounded-b-full cursor-pointer group flex flex-col justify-end pb-2 origin-top ${activeBell === b.id ? 'scale-y-125' : ''}`}
          >
            <div className="w-4 h-4 bg-orange-800 rounded-full mx-auto shadow-inner group-hover:bg-orange-600 transition-colors" />
          </div>
        ))}
      </div>
      <div className="absolute top-12 w-full text-center pointer-events-none text-stone-500">
        <h2 className="text-xl font-bold uppercase tracking-widest">Resonance Field</h2>
        <p className="text-sm italic">Brush the copper to hear the garden's voice.</p>
      </div>
    </div>
  );
};

export default BellGarden;