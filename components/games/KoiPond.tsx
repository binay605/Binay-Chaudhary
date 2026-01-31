import React, { useState, useEffect, useRef } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const KoiPond: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { playChime, triggerHaptic } = useZenFeedback();
  const ripples = useRef<{x: number, y: number, r: number, a: number}[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const fishes = Array.from({length: 10}).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      angle: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 0.5,
      color: Math.random() > 0.4 ? '#f97316' : '#f8fafc',
      tailPhase: Math.random() * Math.PI * 2,
      size: 15 + Math.random() * 10
    }));

    const animate = () => {
      // Water background
      ctx.fillStyle = '#1e40af';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Deep water texture
      ctx.fillStyle = 'rgba(255,255,255,0.02)';
      for(let i=0; i<canvas.width; i+=100) {
        for(let j=0; j<canvas.height; j+=100) {
          ctx.beginPath();
          ctx.arc(i + Math.sin(Date.now()*0.001 + j)*20, j + Math.cos(Date.now()*0.001 + i)*20, 40, 0, Math.PI*2);
          ctx.fill();
        }
      }

      // Draw Ripples
      for (let i = ripples.current.length - 1; i >= 0; i--) {
        const rip = ripples.current[i];
        ctx.strokeStyle = `rgba(255, 255, 255, ${rip.a})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
        rip.r += 2;
        rip.a -= 0.01;
        if (rip.a <= 0) ripples.current.splice(i, 1);
      }

      // Draw Fishes
      fishes.forEach(f => {
        // Ripple physics - fish avoid ripples
        ripples.current.forEach(rip => {
          const dx = f.x - rip.x;
          const dy = f.y - rip.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < rip.r + 50 && dist > rip.r - 20) {
             f.angle += Math.atan2(dy, dx) * 0.01;
             f.speed *= 1.02;
          }
        });

        f.x += Math.cos(f.angle) * f.speed;
        f.y += Math.sin(f.angle) * f.speed;
        f.angle += (Math.random() - 0.5) * 0.04;
        f.tailPhase += 0.2;
        f.speed = Math.max(0.8, f.speed * 0.99);

        if (f.x < -50) f.x = canvas.width + 50;
        if (f.x > canvas.width + 50) f.x = -50;
        if (f.y < -50) f.y = canvas.height + 50;
        if (f.y > canvas.height + 50) f.y = -50;

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);

        // Body
        ctx.fillStyle = f.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Tail
        const tailSwing = Math.sin(f.tailPhase) * (f.size * 0.5);
        ctx.beginPath();
        ctx.moveTo(-f.size * 0.8, 0);
        ctx.quadraticCurveTo(-f.size * 1.2, tailSwing, -f.size * 1.8, tailSwing * 1.2);
        ctx.lineTo(-f.size * 1.8, -tailSwing * 1.2);
        ctx.quadraticCurveTo(-f.size * 1.2, -tailSwing, -f.size * 0.8, 0);
        ctx.fill();

        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    const handleClick = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      ripples.current.push({x, y, r: 0, a: 0.6});
      playChime(150 + Math.random() * 50, 'sine', 0.5, 0.1);
      triggerHaptic(5);
    };

    canvas.addEventListener('mousedown', handleClick);
    canvas.addEventListener('touchstart', handleClick);

    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousedown', handleClick);
    };
  }, []);

  return (
    <div className="h-full w-full bg-blue-900 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-12 w-full text-center pointer-events-none opacity-20">
        <h2 className="text-white text-6xl font-black uppercase tracking-[0.5em]">Sanctuary</h2>
      </div>
    </div>
  );
};

export default KoiPond;