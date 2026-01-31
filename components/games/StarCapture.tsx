
import React, { useRef, useEffect } from 'react';

const StarCapture: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const stars: any[] = [];
    const particles: any[] = [];

    const playTone = (freq: number) => {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = audioCtxRef.current;
      if (c.state === 'suspended') c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(0, c.currentTime);
      gain.gain.linearRampToValueAtTime(0.1, c.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 1.5);
    };

    const animate = () => {
      ctx.fillStyle = '#0c4a6e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() > 0.95) {
        stars.push({
          x: Math.random() * canvas.width,
          y: -10,
          vy: Math.random() * 2 + 1,
          r: Math.random() * 3 + 1,
          color: '#e0f2fe'
        });
      }

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.y += s.vy;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.y > canvas.height) stars.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;
        ctx.fillStyle = `rgba(224, 242, 254, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.alpha <= 0) particles.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const handleClick = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        const dist = Math.sqrt((mx - s.x) ** 2 + (my - s.y) ** 2);
        if (dist < 40) {
          playTone(200 + Math.random() * 600);
          for (let j = 0; j < 10; j++) {
            particles.push({
              x: s.x, y: s.y,
              vx: (Math.random() - 0.5) * 4,
              vy: (Math.random() - 0.5) * 4,
              r: Math.random() * 2,
              alpha: 1
            });
          }
          stars.splice(i, 1);
        }
      }
    };

    canvas.addEventListener('mousedown', handleClick);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-sky-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-sky-200">
        <h2 className="text-xl font-bold uppercase tracking-widest">Sky Collector</h2>
        <p className="text-sm opacity-60">Catch the falling sparks to weave a celestial song.</p>
      </div>
    </div>
  );
};

export default StarCapture;
