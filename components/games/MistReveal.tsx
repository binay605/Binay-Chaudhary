import React, { useRef, useEffect, useState } from 'react';

const MistReveal: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wiped, setWiped] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Drawing a minimalist landscape background first
    const drawBackground = () => {
      // Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      skyGrad.addColorStop(0, '#bae6fd');
      skyGrad.addColorStop(1, '#7dd3fc');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sun
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(canvas.width * 0.8, canvas.height * 0.2, 50, 0, Math.PI * 2);
      ctx.fill();

      // Mountains
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);
      ctx.lineTo(canvas.width * 0.3, canvas.height * 0.5);
      ctx.lineTo(canvas.width * 0.6, canvas.height);
      ctx.fill();

      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(canvas.width * 0.4, canvas.height);
      ctx.lineTo(canvas.width * 0.7, canvas.height * 0.4);
      ctx.lineTo(canvas.width, canvas.height);
      ctx.fill();
    };

    drawBackground();

    // Create the mist layer image
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tctx = tempCanvas.getContext('2d')!;
    tctx.fillStyle = '#f8fafc';
    tctx.fillRect(0, 0, canvas.width, canvas.height);
    // Add some noise to mist
    for(let i=0; i<1000; i++) {
        tctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.1})`;
        tctx.beginPath();
        tctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, Math.random()*50, 0, Math.PI*2);
        tctx.fill();
    }

    const mistImg = tempCanvas;

    // Interaction loop
    const handleMove = (e: any) => {
        if (!e.buttons && !e.touches) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
        const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

        tctx.globalCompositeOperation = 'destination-out';
        tctx.beginPath();
        tctx.arc(x, y, 60, 0, Math.PI * 2);
        tctx.fill();
        setWiped(w => w + 1);
    };

    const render = () => {
        drawBackground();
        ctx.drawImage(mistImg, 0, 0);
        requestAnimationFrame(render);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute top-8 w-full text-center pointer-events-none">
        <span className="bg-white/40 backdrop-blur-md px-6 py-2 rounded-full text-slate-400 font-bold uppercase tracking-widest text-xs">
          Wipe the fog to find the horizon.
        </span>
      </div>
    </div>
  );
};

export default MistReveal;