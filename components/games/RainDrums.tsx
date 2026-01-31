
import React, { useRef } from 'react';

const RainDrums: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playDrum = (freq: number, type: OscillatorType) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  };

  const drums = [
    { name: 'Clay', freq: 150, type: 'sine' as OscillatorType, color: 'bg-orange-700' },
    { name: 'Wood', freq: 220, type: 'triangle' as OscillatorType, color: 'bg-amber-900' },
    { name: 'Metal', freq: 880, type: 'sine' as OscillatorType, color: 'bg-zinc-400' },
    { name: 'Stone', freq: 100, type: 'square' as OscillatorType, color: 'bg-stone-700' }
  ];

  return (
    <div className="h-full w-full bg-emerald-50 flex items-center justify-center gap-8 p-12 overflow-hidden">
      {drums.map(d => (
        <div
          key={d.name}
          onClick={() => playDrum(d.freq, d.type)}
          className={`w-32 h-32 ${d.color} rounded-full cursor-pointer shadow-xl transform active:scale-90 transition-all flex items-center justify-center border-b-8 border-black/20 group`}
        >
          <span className="text-white/40 font-bold uppercase tracking-widest text-[10px] group-hover:text-white/80 transition-colors">{d.name}</span>
        </div>
      ))}
      <div className="absolute top-12 w-full text-center">
        <h2 className="text-emerald-800 text-2xl font-bold">Rain Drums</h2>
        <p className="text-emerald-600/60 text-sm mt-2">Tap the vessels to hear their forest voice.</p>
      </div>
    </div>
  );
};

export default RainDrums;
