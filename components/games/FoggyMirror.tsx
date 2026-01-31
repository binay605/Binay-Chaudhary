import React, { useRef, useEffect, useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const FoggyMirror: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isWiping, setIsWiping] = useState(false);
  const { playNoise, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Draw the "mirror" background
    const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    bgGradient.addColorStop(0, '#94a3b8');
    bgGradient.addColorStop(1, '#475569');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create fog on a separate buffer
    const fogCanvas = document.createElement('canvas');
    fogCanvas.width = canvas.width;
    fogCanvas.height = canvas.height;
    const fctx = fogCanvas.getContext('2d')!;
    fctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    fctx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);

    const animate = () => {
      // Background mirror render
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Reflection hints
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.beginPath();
      ctx.ellipse(canvas.width/2, canvas.height/2, 200, 300, 0.2, 0, Math.PI*2);
      ctx.fill();

      // Slowly re-fog the mirror on the buffer
      fctx.fillStyle = 'rgba(255, 255, 255, 0.002)';
      fctx.fillRect(0, 0, fogCanvas.width, fogCanvas.height);

      ctx.drawImage(fogCanvas, 0, 0);
      requestAnimationFrame(animate);
    };

    const wipe = (e: any) => {
      if (!isWiping) return;
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      fctx.globalCompositeOperation = 'destination-out';
      fctx.beginPath();
      fctx.arc(x, y, 45, 0, Math.PI * 2);
      fctx.fill();
      fctx.globalCompositeOperation = 'source-over';

      if (Math.random() > 0.7) {
        playNoise(0.05, 3000, 0.02);
        triggerHaptic(5);
      }
    };

    const animId = requestAnimationFrame(animate);
    
    const handleDown = (e: any) => {
        setIsWiping(true);
        wipe(e);
    };

    canvas.addEventListener('mousedown', handleDown);
    canvas.addEventListener('mousemove', wipe);
    canvas.addEventListener('mouseup', () => setIsWiping(false));
    canvas.addEventListener('touchstart', handleDown);
    canvas.addEventListener('touchmove', wipe);
    canvas.addEventListener('touchend', () => setIsWiping(false));

    return () => cancelAnimationFrame(animId);
  }, [isWiping]);

  return (
    <div className="h-full w-full bg-slate-400 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
         <span className="bg-white/20 backdrop-blur-xl px-10 py-3 rounded-full text-white font-black text-xs uppercase tracking-[0.4em] shadow-2xl border border-white/30">
           Wipe the Shroud
         </span>
      </div>
    </div>
  );
};

export default FoggyMirror;