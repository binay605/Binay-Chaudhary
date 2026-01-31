import React, { useRef, useState, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const CrystalChimes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shards = useRef<any[]>([]);
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]; // High Major Pentatonic

    for (let i = 0; i < 15; i++) {
      shards.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 35 + Math.random() * 45,
        freq: scale[Math.floor(Math.random() * scale.length)],
        hue: 180 + Math.random() * 60,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        vibrate: 0
      });
    }

    const animate = () => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      shards.current.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0 || s.x > canvas.width) s.vx *= -1;
        if (s.y < 0 || s.y > canvas.height) s.vy *= -1;

        if (s.vibrate > 0) s.vibrate *= 0.9;

        ctx.save();
        const vOff = Math.sin(Date.now() * 0.1) * s.vibrate;
        ctx.translate(s.x + vOff, s.y);
        ctx.rotate(Date.now() * 0.0005);
        
        // Prismatic Shadow
        ctx.shadowBlur = 20 + s.vibrate * 2;
        ctx.shadowColor = `hsla(${s.hue}, 80%, 70%, 0.5)`;
        
        ctx.fillStyle = `hsla(${s.hue}, 60%, 80%, ${0.4 + s.vibrate/10})`;
        ctx.beginPath();
        const sides = 4;
        for (let i = 0; i < sides; i++) {
          const ang = (i / sides) * Math.PI * 2;
          const px = Math.cos(ang) * s.size;
          const py = Math.sin(ang) * s.size;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        
        ctx.strokeStyle = `hsla(${s.hue}, 100%, 95%, 0.8)`;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const strike = (e: any) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

    shards.current.forEach(s => {
      const dist = Math.sqrt((mx - s.x)**2 + (my - s.y)**2);
      if (dist < s.size + 20) {
        s.vibrate = 10;
        playChime(s.freq, 'sine', 3, 0.1);
        triggerHaptic(5);
      }
    });
  };

  return (
    <div className="h-full w-full bg-slate-50 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} onMouseDown={strike} onTouchStart={strike} className="w-full h-full cursor-pointer" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h2 className="text-cyan-200 text-9xl font-black uppercase tracking-tighter opacity-20">Ringing</h2>
      </div>
    </div>
  );
};

export default CrystalChimes;