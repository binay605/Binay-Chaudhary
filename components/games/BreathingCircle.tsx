import React, { useState, useEffect } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const BreathingCircle: React.FC = () => {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'pause'>('inhale');
  const [timer, setTimer] = useState(4);
  const { playNoise } = useZenAudio();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          switch (phase) {
            case 'inhale': setPhase('hold'); return 4;
            case 'hold': setPhase('exhale'); return 4;
            case 'exhale': setPhase('pause'); return 4;
            case 'pause': setPhase('inhale'); return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase]);

  // Audio heartbeat for breathing
  useEffect(() => {
    if (phase === 'inhale') {
      playNoise(3.5, 400, 0.03); // Soft rushing air
    } else if (phase === 'exhale') {
      playNoise(3.5, 200, 0.02); // Deep sigh
    }
  }, [phase]);

  const getPhaseStyles = () => {
    switch (phase) {
      case 'inhale': return 'scale-150 bg-teal-300 shadow-[0_0_50px_rgba(45,212,191,0.5)]';
      case 'hold': return 'scale-150 bg-emerald-400 shadow-[0_0_70px_rgba(52,211,153,0.6)]';
      case 'exhale': return 'scale-100 bg-teal-500';
      case 'pause': return 'scale-100 bg-teal-600';
    }
  };

  const getInstruction = () => {
    switch (phase) {
      case 'inhale': return 'Breathe In';
      case 'hold': return 'Hold';
      case 'exhale': return 'Breathe Out';
      case 'pause': return 'Wait';
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-teal-50">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-64 h-64 rounded-full border-4 border-teal-200 opacity-30"></div>
        <div className={`
          w-48 h-48 rounded-full shadow-2xl transition-all duration-[4000ms] ease-in-out flex items-center justify-center
          ${getPhaseStyles()}
        `}>
          <div className="text-white text-4xl font-bold">{timer}</div>
        </div>
      </div>
      <div className="mt-24 text-center">
        <h2 className="text-3xl font-bold text-teal-800 mb-2">{getInstruction()}</h2>
        <p className="text-teal-600 max-w-xs px-4">Synchronize your heartbeat with the flow of digital breath.</p>
      </div>
      <div className="mt-8 flex gap-2">
        {['inhale', 'hold', 'exhale', 'pause'].map(p => (
          <div key={p} className={`w-3 h-3 rounded-full ${phase === p ? 'bg-teal-500 scale-125' : 'bg-teal-200'}`} />
        ))}
      </div>
    </div>
  );
};

export default BreathingCircle;