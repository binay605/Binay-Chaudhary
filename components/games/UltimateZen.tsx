import React, { useState, useRef, useEffect } from 'react';
import { getZenWisdom } from '../../geminiService';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const UltimateZen: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wisdom, setWisdom] = useState<any>(null);
  const [holding, setHolding] = useState(false);
  const [flash, setFlash] = useState(false);
  const particles = useRef<any[]>([]);
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const animate = () => {
      ctx.fillStyle = '#fffbeb';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.current.length - 1; i >= 0; i--) {
        const p = particles.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.006;
        p.size *= 0.997;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.shadowBlur = p.size * 3;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (p.life <= 0) particles.current.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const release = async () => {
    setHolding(false);
    setFlash(true);
    triggerHaptic([100, 50, 150]);
    
    setTimeout(() => setFlash(false), 1200);
    
    const w = await getZenWisdom();
    setWisdom(w);
    
    // enlightenment Chord synthesis
    const baseFreq = 110;
    [1, 1.5, 2, 2.5, 3, 4, 5, 6].forEach(m => {
        playChime(baseFreq * m, 'sine', 8, 0.04);
    });

    for (let i = 0; i < 250; i++) {
      particles.current.push({
        x: window.innerWidth / 2,
        y: (window.innerHeight - 64) / 2,
        vx: (Math.random() - 0.5) * 24,
        vy: (Math.random() - 0.5) * 24,
        size: Math.random() * 20 + 2,
        life: 2.0,
        color: `hsla(${Math.random() * 50 + 15}, 90%, 65%, 1)`
      });
    }
  };

  const handleStart = () => {
    setHolding(true);
    playChime(110, 'sine', 1, 0.02);
    triggerHaptic(20);
  };

  return (
    <div className="h-full w-full bg-amber-50 overflow-hidden relative flex flex-col items-center justify-center game-transition-enter">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Screen flash overlay */}
      <div className={`absolute inset-0 bg-white transition-opacity duration-[1500ms] pointer-events-none z-[100] ${flash ? 'opacity-100' : 'opacity-0'}`} />

      <div className="relative z-10 flex flex-col items-center gap-12 text-center p-8">
        {wisdom && (
          <div className="bg-white/70 backdrop-blur-3xl p-12 rounded-[5rem] shadow-2xl border border-white max-w-2xl animate-in zoom-in slide-in-from-bottom-12 duration-[1200ms] ease-out">
            <p className="text-3xl italic text-amber-950 leading-relaxed font-light tracking-tight">"{wisdom.quote}"</p>
            <div className="w-16 h-1 bg-amber-300 mx-auto my-8 rounded-full opacity-60" />
            <p className="text-xs font-black text-amber-600 uppercase tracking-[0.5em]">— {wisdom.author}</p>
          </div>
        )}

        <div className="relative group">
            <div className={`absolute inset-[-40px] bg-amber-400 blur-[80px] opacity-10 group-hover:opacity-30 transition-opacity duration-1000 ${holding ? 'opacity-70 scale-150' : ''}`} />
            <button
            onMouseDown={handleStart}
            onMouseUp={release}
            onTouchStart={handleStart}
            onTouchEnd={release}
            className={`
                relative w-56 h-56 rounded-full shadow-[0_30px_60px_rgba(251,191,36,0.4)] transition-all duration-700
                ${holding ? 'scale-110 bg-amber-400 border-[16px] border-white ring-[20px] ring-amber-200/20' : 'bg-amber-100 hover:scale-105 border-4 border-amber-200'}
                flex items-center justify-center font-black uppercase tracking-[0.4em] text-amber-800 text-xl
            `}
            >
            {holding ? 'BREATHE' : 'AWAKEN'}
            </button>
        </div>

        <p className="text-amber-800/30 font-bold uppercase tracking-[0.8em] text-[10px] mt-4 animate-zen-pulse">
          ONE HUNDRED MOMENTS. ONE ETERNAL STILLNESS.
        </p>
      </div>
    </div>
  );
};

export default UltimateZen;