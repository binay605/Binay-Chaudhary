import React, { useRef } from 'react';

const RainOnTin: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playDrop = (freq: number, resonance: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const noise = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.1, ctx.currentTime + 0.1);

    noise.type = 'square'; // Metallic snap
    noise.frequency.setValueAtTime(freq * 4, ctx.currentTime);

    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + resonance);

    osc.connect(gain);
    noise.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    noise.start();
    osc.stop(ctx.currentTime + resonance);
    noise.stop(ctx.currentTime + resonance);
  };

  const panels = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    freq: 400 + i * 100,
    res: 0.1 + (i * 0.05)
  }));

  return (
    <div className="h-full w-full bg-zinc-100 flex flex-wrap items-center justify-center p-8 gap-4 overflow-hidden">
      {panels.map(p => (
        <div
          key={p.id}
          onClick={() => playDrop(p.freq, p.res)}
          className="w-32 h-64 bg-zinc-300 rounded-lg shadow-inner border-x-4 border-zinc-400 cursor-pointer active:scale-95 transition-transform relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
          <div className="h-full w-full flex flex-col justify-around opacity-20 group-hover:opacity-40 transition-opacity">
            {Array.from({length: 8}).map((_, j) => <div key={j} className="h-1 bg-zinc-500 w-full" />)}
          </div>
        </div>
      ))}
      <div className="absolute top-8 w-full text-center pointer-events-none text-zinc-500">
        <h2 className="text-xl font-bold uppercase tracking-widest">Tin Roof Percussion</h2>
        <p className="text-xs mt-2 italic">Tap the panels to hear the storm sing.</p>
      </div>
    </div>
  );
};

export default RainOnTin;