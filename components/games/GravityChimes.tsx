import React, { useRef, useEffect } from 'react';

const GravityChimes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const bars: any[] = [];
    const numBars = 8;
    for (let i = 0; i < numBars; i++) {
      bars.push({
        x: (canvas.width / (numBars + 1)) * (i + 1),
        y: canvas.height * 0.4 + (Math.random() - 0.5) * 200,
        w: 60,
        h: 10,
        freq: 220 * Math.pow(1.059, i * 2), // Musical intervals
        active: false
      });
    }

    const balls: any[] = [];

    const playChime = (freq: number) => {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = audioCtxRef.current;
      if (c.state === 'suspended') c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(0.1, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 1.5);
    };

    const animate = () => {
      ctx.fillStyle = '#fafafa';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Bars
      bars.forEach(b => {
        ctx.fillStyle = b.active ? '#fbbf24' : '#d4d4d8';
        ctx.fillRect(b.x - b.w/2, b.y, b.w, b.h);
        b.active = false;
      });

      // Update and Draw Balls
      for (let i = balls.length - 1; i >= 0; i--) {
        const ball = balls[i];
        ball.vy += 0.2; // Gravity
        ball.x += ball.vx;
        ball.y += ball.vy;

        // Collision with bars
        bars.forEach(b => {
          if (ball.y + ball.r > b.y && ball.y - ball.r < b.y + b.h &&
              ball.x > b.x - b.w/2 && ball.x < b.x + b.w/2) {
             ball.vy = -Math.abs(ball.vy) * 0.8;
             ball.y = b.y - ball.r;
             b.active = true;
             playChime(b.freq);
          }
        });

        ctx.fillStyle = '#a1a1aa';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fill();

        if (ball.y > canvas.height + 20) balls.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const addBall = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      balls.push({ x, y, vx: (Math.random() - 0.5) * 4, vy: 0, r: 8 });
    };

    canvas.addEventListener('mousedown', addBall);
    canvas.addEventListener('touchstart', addBall);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-300 font-black uppercase tracking-widest text-lg opacity-20">
        Resonance Field
      </div>
    </div>
  );
};

export default GravityChimes;