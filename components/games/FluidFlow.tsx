import React, { useRef, useEffect } from 'react';

const FluidFlow: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight - 64;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const particleCount = 450; // Increased for richer visuals

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      baseHue: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.baseHue = Math.random() * 360;
        this.color = `hsla(${this.baseHue}, 80%, 70%, 0.6)`;
        this.size = 1.5 + Math.random() * 3;
      }

      update(mx: number, my: number, active: boolean, mVelX: number, mVelY: number) {
        if (active) {
          const dx = mx - this.x;
          const dy = my - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 250) {
            const force = (250 - dist) / 250;
            // React to mouse velocity for "swirling"
            this.vx += (dx / dist) * force * 0.8 + mVelX * force * 0.05;
            this.vy += (dy / dist) * force * 0.8 + mVelY * force * 0.05;
            this.color = `hsla(${this.baseHue}, 90%, 80%, 0.8)`;
          } else {
            this.color = `hsla(${this.baseHue}, 60%, 60%, 0.4)`;
          }
        }
        this.x += this.vx;
        this.y += this.vy;
        
        // Liquid drag
        this.vx *= 0.97;
        this.vy *= 0.97;

        // Soft bounce with energy loss
        if (this.x < 0 || this.x > canvas!.width) this.vx *= -0.8;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -0.8;
        
        // Random drift
        this.vx += (Math.random() - 0.5) * 0.1;
        this.vy += (Math.random() - 0.5) * 0.1;
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
    }

    let mx = 0, my = 0, active = false, lastMx = 0, lastMy = 0, mVelX = 0, mVelY = 0;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const currX = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const currY = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      mVelX = currX - lastMx;
      mVelY = currY - lastMy;
      lastMx = mx = currX;
      lastMy = my = currY;
      active = true;
    };

    const animate = () => {
      // Hypnotic trail persistence
      ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update(mx, my, active, mVelX, mVelY);
        p.draw(ctx);
      });
      
      // Decay mouse velocity
      mVelX *= 0.9;
      mVelY *= 0.9;

      requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    canvas.addEventListener('mousedown', () => active = true);
    canvas.addEventListener('mouseup', () => active = false);
    canvas.addEventListener('mouseleave', () => active = false);
    
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <h2 className="text-[20vw] font-black text-white uppercase tracking-tighter">Fluid</h2>
      </div>
      <div className="absolute bottom-10 w-full text-center pointer-events-none text-cyan-400 font-black uppercase tracking-[0.8em] text-[10px]">
        Swirl the ether.
      </div>
    </div>
  );
};

export default FluidFlow;