import React, { useRef, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const FireEmbers: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { playNoise, playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const particles: Ember[] = [];

    class Ember {
      x: number; y: number; vx: number; vy: number; life: number; size: number; color: string;
      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 3;
        this.vy = -Math.random() * 5 - 2;
        this.life = 1;
        this.size = Math.random() * 5 + 1;
        this.color = `hsla(${Math.random() * 40 + 10}, 100%, 60%, 1)`;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy *= 0.99;
        this.vx += (Math.random() - 0.5) * 0.3;
        this.life -= 0.008;
      }
      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      }
    }

    const animate = () => {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height - 80;
      
      // Heart glow
      const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 200);
      grad.addColorStop(0, 'rgba(251, 146, 60, 0.3)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (Math.random() > 0.8) {
        particles.push(new Ember(centerX + (Math.random() - 0.5) * 80, centerY));
        // Subtle crackle
        if (Math.random() > 0.9) playNoise(0.01, 8000, 0.02);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);
        if (p.life <= 0) particles.splice(i, 1);
      }

      requestAnimationFrame(animate);
    };

    const handlePoke = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      
      for (let i = 0; i < 15; i++) {
        particles.push(new Ember(x, y));
      }
      playNoise(0.1, 5000, 0.1);
      playChime(150, 'triangle', 0.2, 0.05);
      triggerHaptic(20);
    };

    canvas.addEventListener('mousedown', handlePoke);
    canvas.addEventListener('touchstart', handlePoke);

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-pointer" />
      <div className="absolute top-1/2 w-full text-center pointer-events-none">
        <h2 className="text-orange-600/10 text-[10vw] font-black uppercase tracking-widest">Ignition</h2>
      </div>
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-orange-400 opacity-40 font-black uppercase tracking-[0.5em] text-xs">
        Warmth in the Dark
      </div>
    </div>
  );
};

export default FireEmbers;