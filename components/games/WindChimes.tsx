import React, { useState, useRef } from 'react';

const WindChimes: React.FC = () => {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playChime = (freq: number) => {
    if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 3);
  };

  const chimes = [
    { freq: 440, height: '60%' },
    { freq: 493, height: '55%' },
    { freq: 523, height: '50%' },
    { freq: 587, height: '45%' },
    { freq: 659, height: '40%' },
  ];

  return (
    <div className="h-full w-full bg-yellow-50 flex items-start justify-center gap-6 p-24 overflow-hidden">
      <div className="absolute top-0 w-full h-4 bg-yellow-800/20"></div>
      {chimes.map((c, i) => (
        <div
          key={i}
          onClick={() => playChime(c.freq)}
          style={{ height: c.height }}
          className="w-4 bg-yellow-600 rounded-b-full cursor-pointer hover:bg-yellow-400 transition-all hover:scale-y-110 origin-top shadow-md flex flex-col justify-end pb-4"
        >
          <div className="w-1 h-12 bg-white/20 mx-auto rounded-full"></div>
        </div>
      ))}
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
        <h2 className="text-2xl font-bold text-yellow-800/50">Summer Breeze</h2>
        <p className="text-yellow-600/40 text-sm mt-2 font-bold tracking-widest uppercase">Tap to disturb the stillness.</p>
      </div>
    </div>
  );
};

export default WindChimes;