import React, { useRef, useEffect, useState } from 'react';
import { useZenAudio } from '../../hooks/useZenAudio';

const GlacierMelt: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [percent, setPercent] = useState(100);
  const { playNoise, playChime } = useZenAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const drawIce = () => {
       const grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 50, canvas.width/2, canvas.height/2, 300);
       grad.addColorStop(0, '#e0f2fe');
       grad.addColorStop(0.5, '#7dd3fc');
       grad.addColorStop(1, '#0284c7');
       ctx.fillStyle = grad;
       ctx.fillRect(0, 0, canvas.width, canvas.height);
       
       ctx.strokeStyle = 'rgba(255,255,255,0.2)';
       for(let i=0; i<20; i++) {
         ctx.beginPath();
         ctx.moveTo(Math.random()*canvas.width, Math.random()*canvas.height);
         ctx.lineTo(Math.random()*canvas.width, Math.random()*canvas.height);
         ctx.stroke();
       }
    };

    drawIce();

    const checkMelt = () => {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let empty = 0;
      for(let i=3; i<pixels.length; i+=40) {
        if(pixels[i] === 0) empty++;
      }
      setPercent(Math.round(100 - (empty / (pixels.length/40)) * 100));
    };

    const handleAction = (x: number, y: number) => {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 50, 0, Math.PI * 2);
        ctx.fill();
        checkMelt();
        if (Math.random() > 0.8) {
            playNoise(0.1, 5000, 0.01); // Crackle
            playChime(1000 + Math.random() * 2000, 'sine', 0.5, 0.01); // Drip
        }
    }

    canvas.addEventListener('mousemove', (e) => {
      if(e.buttons === 1) handleAction(e.clientX, e.clientY - 64);
    });

    canvas.addEventListener('touchmove', (e) => {
        handleAction(e.touches[0].clientX, e.touches[0].clientY - 64);
    });

  }, []);

  return (
    <div className="h-full w-full bg-cyan-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-8 w-full text-center flex flex-col items-center">
        <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-white font-bold text-sm shadow-xl">
          Glacier Integrity: {percent}%
        </span>
        <p className="text-cyan-200 mt-4 text-xs font-medium uppercase tracking-widest">Rub the ice to release the heat.</p>
      </div>
      {percent === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-cyan-500/50 backdrop-blur-xl animate-in fade-in duration-1000">
           <div className="text-white text-3xl font-bold italic">All that was solid is now fluid.</div>
        </div>
      )}
    </div>
  );
};

export default GlacierMelt;