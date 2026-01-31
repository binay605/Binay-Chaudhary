import React, { useRef, useEffect, useState } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

interface CelestialBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
  color: string;
  hue: number;
}

const Orbitals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bodiesRef = useRef<CelestialBody[]>([]);
  const { playChime, triggerHaptic } = useZenFeedback();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    // Add a sun in the center
    bodiesRef.current = [{
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: 0,
      vy: 0,
      mass: 800,
      color: '#facc15',
      hue: 45
    }];

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const bodies = bodiesRef.current;
      const G = 0.4;

      // Update physics
      for (let i = 0; i < bodies.length; i++) {
        for (let j = 0; j < bodies.length; j++) {
          if (i === j) continue;
          const b1 = bodies[i];
          const b2 = bodies[j];
          const dx = b2.x - b1.x;
          const dy = b2.y - b1.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq);
          
          if (dist < Math.sqrt(b1.mass) + Math.sqrt(b2.mass)) {
             // Collision sound
             if (b1.mass < 500) { // Don't move the sun
                b1.vx *= -0.5;
                b1.vy *= -0.5;
                if (Math.random() > 0.9) playChime(400 + b1.mass, 'sine', 0.5, 0.05);
             }
             continue;
          }

          const force = (G * b1.mass * b2.mass) / distSq;
          const ax = (force * dx) / dist / b1.mass;
          const ay = (force * dy) / dist / b1.mass;
          b1.vx += ax;
          b1.vy += ay;
        }
      }

      // Update positions and draw
      bodies.forEach(b => {
        b.x += b.vx;
        b.y += b.vy;

        ctx.fillStyle = b.color;
        ctx.shadowBlur = b.mass / 8;
        ctx.shadowColor = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, Math.sqrt(b.mass), 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  const addBody = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (('touches' in e) ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (('touches' in e) ? e.touches[0].clientY : e.clientY) - rect.top;

    const hue = Math.random() * 360;
    const mass = 15 + Math.random() * 40;
    bodiesRef.current.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 6,
      mass,
      hue,
      color: `hsl(${hue}, 80%, 70%)`
    });
    
    playChime(200 + hue, 'sine', 1.5, 0.1);
    triggerHaptic(10);
  };

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} onMouseDown={addBody} onTouchStart={addBody} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none">
         <p className="text-blue-400/30 text-[10px] font-black uppercase tracking-[1em]">Celestial Echoes</p>
      </div>
      <button 
        onClick={() => bodiesRef.current = bodiesRef.current.slice(0, 1)}
        className="absolute top-6 right-6 bg-white/5 border border-white/10 text-white/40 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition"
      >
        COLLAPSE GALAXY
      </button>
    </div>
  );
};

export default Orbitals;