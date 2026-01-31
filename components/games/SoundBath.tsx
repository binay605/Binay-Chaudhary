
import React, { useRef, useState } from 'react';

const SoundBath: React.FC = () => {
  const [active, setActive] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodes = useRef<any[]>([]);

  const start = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const frequencies = [110, 164.81, 220, 329.63]; // A major/minor neutral drone
    frequencies.forEach(f => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      nodes.current.push({ osc, gain });
    });
    setActive(true);
  };

  const stop = () => {
    const ctx = audioCtxRef.current;
    if (ctx) {
      nodes.current.forEach(({ gain, osc }) => {
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 2);
        setTimeout(() => osc.stop(), 2000);
      });
      nodes.current = [];
    }
    setActive(false);
  };

  return (
    <div className="h-full w-full bg-indigo-950 flex flex-col items-center justify-center p-8 overflow-hidden transition-colors duration-1000">
      <div className="relative flex items-center justify-center">
        {active && (
          <>
            <div className="absolute w-96 h-96 border-4 border-indigo-400/20 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
            <div className="absolute w-[500px] h-[500px] border-2 border-indigo-300/10 rounded-full animate-ping" style={{ animationDuration: '6s' }} />
          </>
        )}
        
        <button 
          onClick={active ? stop : start}
          className={`w-48 h-48 rounded-full z-10 transition-all duration-700 flex flex-col items-center justify-center shadow-2xl border-4 ${active ? 'bg-indigo-400 border-indigo-200 scale-110' : 'bg-indigo-900 border-indigo-800 hover:scale-105'}`}
        >
          <span className="text-white text-xl font-bold tracking-widest uppercase">{active ? 'Release' : 'Immerse'}</span>
          <div className="mt-2 text-indigo-200 text-[10px] opacity-60">Binaural Drone</div>
        </button>
      </div>

      <div className="mt-24 text-center max-w-sm px-8">
        <h2 className="text-2xl font-bold text-white mb-4">The Resonance Pool</h2>
        <p className="text-indigo-200 opacity-60 leading-relaxed font-medium">
          Close your eyes. Let the fundamental frequencies realign your focus.
        </p>
      </div>
    </div>
  );
};

export default SoundBath;
