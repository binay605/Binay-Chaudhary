import React, { useRef, useEffect } from 'react';

const GrassWhistler: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const blades: any[] = [];
    for (let i = 0; i < 60; i++) {
      blades.push({
        x: (i / 60) * canvas.width,
        h: 200 + Math.random() * 200,
        angle: 0,
        freq: 200 + (i / 60) * 800,
        color: `hsl(${100 + Math.random() * 40}, 50%, ${30 + Math.random() * 20}%)`
      });
    }

    const playWhistle = (freq: number) => {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = audioCtxRef.current;
      if (c.state === 'suspended') c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(0, c.currentTime);
      gain.gain.linearRampToValueAtTime(0.02, c.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 0.8);
    };

    let mx = -100;
    const animate = () => {
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blades.forEach(b => {
        const dx = mx - b.x;
        if (Math.abs(dx) < 50) {
          b.angle = (dx / 50) * 0.4;
          if (Math.abs(b.angle) > 0.3) playWhistle(b.freq);
        } else {
          b.angle *= 0.9;
        }

        ctx.strokeStyle = b.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(b.x, canvas.height);
        ctx.quadraticCurveTo(b.x + b.angle * 100, canvas.height - b.h / 2, b.x + b.angle * 200, canvas.height - b.h);
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-emerald-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-1/4 w-full text-center pointer-events-none text-emerald-800/20">
        <h2 className="text-8xl font-black uppercase tracking-tighter">Harmonious</h2>
      </div>
    </div>
  );
};

export default GrassWhistler;