import React, { useState, useEffect, useRef } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const FidgetSpinner: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const requestRef = useRef<number | null>(null);
  const { getCtx } = useZenAudio();
  const whirrNode = useRef<any>(null);

  useEffect(() => {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 0;
    gain.gain.value = 0;
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    whirrNode.current = { osc, gain };

    return () => {
      osc.stop();
      osc.disconnect();
    };
  }, []);

  useEffect(() => {
    if (whirrNode.current) {
      const pitch = velocity * 5;
      whirrNode.current.osc.frequency.setTargetAtTime(pitch, getCtx().currentTime, 0.1);
      whirrNode.current.gain.gain.setTargetAtTime(Math.min(0.05, velocity / 500), getCtx().currentTime, 0.1);
    }
  }, [velocity]);

  const spin = () => {
    setVelocity(v => Math.min(v + 15, 60));
  };

  const animate = () => {
    setRotation(r => (r + velocity) % 360);
    setVelocity(v => v * 0.99); 
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current !== null) cancelAnimationFrame(requestRef.current);
    };
  }, [velocity]);

  return (
    <div className="h-full w-full bg-purple-50 flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="mb-12 text-center">
        <h2 className="text-2xl font-bold text-purple-800">Kinetic Release</h2>
        <p className="text-purple-500">Listen to the whirr of your focus.</p>
      </div>
      <div onClick={spin} className="relative w-64 h-64 cursor-pointer transition-transform active:scale-95 flex items-center justify-center">
        <div style={{ transform: `rotate(${rotation}deg)` }} className="w-full h-full relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-16 h-16 bg-purple-700 rounded-full z-10 shadow-lg border-4 border-purple-400"></div>
          </div>
          {[0, 120, 240].map(deg => (
            <div key={deg} style={{ transform: `rotate(${deg}deg) translateY(-80px)` }} className="absolute top-1/2 left-1/2 -ml-10 -mt-10 w-20 h-20 bg-purple-600 rounded-full shadow-xl flex items-center justify-center">
              <div className="w-8 h-8 bg-purple-400 rounded-full"></div>
            </div>
          ))}
          {[0, 120, 240].map(deg => (
            <div key={`conn-${deg}`} style={{ transform: `rotate(${deg}deg)` }} className="absolute top-1/2 left-1/2 -ml-4 -mt-10 w-8 h-20 bg-purple-600" />
          ))}
        </div>
      </div>
      <div className="mt-16 w-full max-w-xs">
        <div className="h-2 w-full bg-purple-200 rounded-full overflow-hidden">
          <div className="h-full bg-purple-500 transition-all duration-300" style={{ width: `${(velocity / 60) * 100}%` }} />
        </div>
      </div>
      <button onClick={spin} className="mt-12 bg-purple-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-purple-700 transition transform active:scale-95">
        CLICK TO FLICK
      </button>
    </div>
  );
};

export default FidgetSpinner;