import React, { useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const PaperShredder: React.FC = () => {
  const [text, setText] = useState('');
  const [shredding, setShredding] = useState(false);
  const [shreddedLines, setShreddedLines] = useState<string[]>([]);
  const { playNoise, playChime, triggerHaptic } = useZenFeedback();

  const handleShred = () => {
    if (!text.trim()) return;
    setShredding(true);
    
    // Satisfying mechanical shredding audio
    const shredInterval = setInterval(() => {
      playNoise(0.08, 4000 + Math.random() * 2000, 0.05);
      playChime(150 + Math.random() * 50, 'triangle', 0.1, 0.02);
      triggerHaptic(5);
    }, 80);

    setTimeout(() => {
      clearInterval(shredInterval);
      setShredding(false);
      setShreddedLines([text, ...shreddedLines]);
      setText('');
      triggerHaptic([30, 10, 30]);
    }, 2000);
  };

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col items-center justify-center p-6 game-transition-enter">
      <div className="w-full max-w-md bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 animate-in slide-in-from-bottom-12 duration-1000">
        <h2 className="text-2xl font-black text-slate-800 mb-2 text-center uppercase tracking-tighter">Release</h2>
        <p className="text-slate-400 text-[10px] mb-8 text-center font-bold uppercase tracking-[0.2em]">Dissolve your thoughts.</p>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={shredding}
          onFocus={() => triggerHaptic(10)}
          className="w-full h-40 p-6 bg-slate-50 rounded-3xl border-2 border-slate-100 focus:border-rose-200 focus:outline-none transition-all resize-none text-slate-700 font-medium placeholder:text-slate-300"
          placeholder="What weighs on you right now?"
        />

        <button
          onClick={handleShred}
          disabled={shredding || !text.trim()}
          className={`
            w-full mt-8 py-5 rounded-3xl font-black text-[10px] tracking-[0.4em] text-white transition-all shadow-xl
            ${shredding || !text.trim() ? 'bg-slate-100 text-slate-300' : 'bg-rose-500 hover:bg-rose-600 active:scale-95'}
          `}
        >
          {shredding ? 'SHREDDING...' : 'LET IT GO'}
        </button>
      </div>

      <div className="mt-16 w-full max-w-lg overflow-hidden relative h-48 pointer-events-none">
        {shredding && (
          <div className="absolute top-0 left-0 w-full h-full flex flex-col gap-2 animate-out slide-out-to-bottom-full duration-[2000ms] ease-linear">
            {Array.from({length: 24}).map((_, i) => (
              <div key={i} className="h-1 bg-slate-200 w-full opacity-30 shadow-sm"></div>
            ))}
          </div>
        )}
        
        <div className="flex flex-col-reverse gap-4 opacity-30">
          {shreddedLines.slice(0, 3).map((line, i) => (
            <div key={i} className="bg-white/40 p-4 rounded-2xl text-slate-400 italic text-center blur-[3px] scale-95 select-none">
              {line.substring(0, 60)}...
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PaperShredder;