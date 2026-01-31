
import React, { useState } from 'react';

const OrigamiUnfold: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", // Diamond
    "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", // Square
    "polygon(50% 0%, 100% 100%, 0% 100%)",         // Triangle
    "polygon(25% 0%, 75% 0%, 100% 100%, 0% 100%)", // Trapezoid
    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)" // Pentagon
  ];

  const colors = [
    'bg-white',
    'bg-rose-50',
    'bg-indigo-50',
    'bg-emerald-50',
    'bg-amber-50'
  ];

  const next = () => setStep((s) => (s + 1) % steps.length);

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col items-center justify-center p-12 overflow-hidden">
      <div 
        onClick={next}
        className={`w-80 h-80 ${colors[step]} shadow-2xl transition-all duration-1000 ease-in-out cursor-pointer hover:scale-105 border border-slate-200`}
        style={{ clipPath: steps[step] }}
      >
        <div className="w-full h-full bg-gradient-to-tr from-black/5 to-transparent flex items-center justify-center opacity-30 italic text-slate-400 text-sm">
          Fold
        </div>
      </div>
      <div className="mt-20 text-center max-w-sm">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Paper Heart</h2>
        <p className="text-slate-500">Tap to transform the geometry. Every crease tells a story of transformation.</p>
      </div>
    </div>
  );
};

export default OrigamiUnfold;
