import React, { useRef, useEffect, useState } from 'react';

const TidalRhythm: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState('Inhale');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const animate = () => {
      const time = Date.now() * 0.001;
      const waveHeight = 0.5 + Math.sin(time * 0.4) * 0.3; // Very slow 15-second cycle-ish
      
      // Update text phase based on wave cycle
      const cycle = (time * 0.4) % (Math.PI * 2);
      if (cycle < Math.PI) setPhase('Inhale');
      else setPhase('Exhale');

      ctx.fillStyle = '#f5f5f4'; // Pebble beach color
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Pebbles
      ctx.fillStyle = '#d6d3d1';
      for(let i=0; i<canvas.width; i+=40) {
        for(let j=0; j<canvas.height; j+=40) {
            ctx.beginPath();
            ctx.ellipse(i + Math.sin(i)*10, j + Math.cos(j)*10, 15, 10, i, 0, Math.PI*2);
            ctx.fill();
        }
      }

      // Draw Wave
      const waveY = canvas.height * (0.8 - waveHeight * 0.5);
      const gradient = ctx.createLinearGradient(0, waveY, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
      gradient.addColorStop(1, 'rgba(14, 165, 233, 0.8)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      ctx.lineTo(0, waveY);
      for(let x=0; x<=canvas.width; x+=20) {
          ctx.lineTo(x, waveY + Math.sin(x*0.01 + time)*10);
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.fill();

      // Foam edge
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 5;
      ctx.stroke();

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-stone-100 overflow-hidden relative flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 text-center">
        <h2 className="text-blue-900/40 text-8xl font-black uppercase tracking-tighter mb-4 animate-pulse">
            {phase}
        </h2>
        <p className="text-blue-800/20 font-bold uppercase tracking-[1em] text-sm">
            Tidal Synchronization
        </p>
      </div>
    </div>
  );
};

export default TidalRhythm;