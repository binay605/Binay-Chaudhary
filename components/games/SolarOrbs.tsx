import React, { useRef, useEffect } from 'react';

const SolarOrbs: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const orbs: any[] = [];
    for (let i = 0; i < 6; i++) {
      orbs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        r: 20 + Math.random() * 30,
        hue: i * 60,
        freq: 200 + i * 100
      });
    }

    const playTone = (freq: number) => {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = audioCtxRef.current;
      if (c.state === 'suspended') c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(0, c.currentTime);
      gain.gain.linearRampToValueAtTime(0.05, c.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 1.5);
    };

    const animate = () => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      orbs.forEach(o => {
        o.x += o.vx;
        o.y += o.vy;

        if (o.x < o.r || o.x > canvas.width - o.r) {
          o.vx *= -1;
          playTone(o.freq);
        }
        if (o.y < o.r || o.y > canvas.height - o.r) {
          o.vy *= -1;
          playTone(o.freq);
        }

        ctx.shadowBlur = 20;
        ctx.shadowColor = `hsl(${o.hue}, 80%, 50%)`;
        ctx.fillStyle = `hsl(${o.hue}, 80%, 70%)`;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    const handleClick = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      orbs.forEach(o => {
        const dx = o.x - mx;
        const dy = o.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < o.r + 50) {
          o.vx += dx * 0.1;
          o.vy += dy * 0.1;
          playTone(o.freq * 1.5);
        }
      });
    };

    canvas.addEventListener('mousedown', handleClick);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-500 font-bold tracking-widest text-xs uppercase">
        Harmonic Resonators.
      </div>
    </div>
  );
};

export default SolarOrbs;