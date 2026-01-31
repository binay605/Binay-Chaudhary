import React, { useState, useEffect, useRef } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const RainMaker: React.FC = () => {
  const [intensities, setIntensities] = useState({
    light: 0,
    heavy: 0,
    thunder: 0,
    wind: 0
  });
  const { getCtx } = useZenAudio();
  const nodesRef = useRef<any>({});

  const update = (key: string, val: number) => {
    setIntensities(prev => ({ ...prev, [key]: val }));
  };

  useEffect(() => {
    const ctx = getCtx();
    
    // Simple noise generator for continuous rain
    const createRainNode = (freq: number, q: number) => {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = q;
      
      const gain = ctx.createGain();
      gain.gain.value = 0;
      
      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
      return gain;
    };

    nodesRef.current.rain = createRainNode(800, 1);
    nodesRef.current.wind = createRainNode(200, 0.5);

    return () => {
       Object.values(nodesRef.current).forEach((g: any) => g.disconnect());
    };
  }, []);

  useEffect(() => {
    if (nodesRef.current.rain) {
      nodesRef.current.rain.gain.setTargetAtTime((intensities.light + intensities.heavy) / 200, getCtx().currentTime, 0.1);
    }
    if (nodesRef.current.wind) {
      nodesRef.current.wind.gain.setTargetAtTime(intensities.wind / 200, getCtx().currentTime, 0.5);
    }
  }, [intensities]);

  return (
    <div className="h-full w-full bg-slate-900 flex flex-col items-center justify-center p-8 text-white">
      <div className="text-6xl mb-12">⛈️</div>
      <h2 className="text-2xl font-bold mb-12 text-indigo-300">Rain Mixer</h2>
      <div className="w-full max-w-md space-y-12">
        {Object.entries(intensities).map(([key, value]) => (
          <div key={key} className="space-y-4">
            <div className="flex justify-between items-center px-2">
              <span className="capitalize text-slate-400 font-medium tracking-wide">{key}</span>
              <span className="text-indigo-400 font-bold">{value}%</span>
            </div>
            <input 
              type="range" min="0" max="100" value={value}
              onChange={(e) => update(key, parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        ))}
      </div>
      <div className="mt-16 p-6 border border-slate-700 rounded-2xl bg-slate-800/50 max-w-sm text-center">
        <p className="text-sm text-slate-400"> procedimento noise synthesis is active. Adjust the sliders to sculpt your storm.</p>
      </div>
      <div className="absolute bottom-0 w-full h-32 flex items-end justify-center gap-1 opacity-20 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <div 
            key={i}
            style={{ 
              height: `${Math.random() * (intensities.heavy + intensities.light) * 0.8}%`,
              transition: 'height 0.3s ease'
            }}
            className="w-2 bg-indigo-400 rounded-t-sm"
          />
        ))}
      </div>
    </div>
  );
};

export default RainMaker;