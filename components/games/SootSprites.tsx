import React, { useRef, useEffect } from 'react';

const SootSprites: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const sprites: { x: number, y: number, vx: number, vy: number, r: number, jitter: number }[] = [];
    for(let i=0; i<45; i++) sprites.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.5,
      vy: (Math.random() - 0.5) * 1.5,
      r: 8 + Math.random() * 8,
      jitter: Math.random() * 100
    });

    let mx = -100, my = -100;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    const animate = () => {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      sprites.forEach(s => {
        const dx = mx - s.x;
        const dy = my - s.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < 180) {
          const force = (180 - dist) / 180;
          s.vx -= dx * force * 0.08;
          s.vy -= dy * force * 0.08;
        }

        s.vx *= 0.92;
        s.vy *= 0.92;
        s.x += s.vx;
        s.y += s.vy;

        // Containment with bounce
        if (s.x < s.r) { s.x = s.r; s.vx *= -1; }
        if (s.x > canvas.width - s.r) { s.x = canvas.width - s.r; s.vx *= -1; }
        if (s.y < s.r) { s.y = s.r; s.vy *= -1; }
        if (s.y > canvas.height - s.r) { s.y = canvas.height - s.r; s.vy *= -1; }

        // Procedural Jitter for "fuzzy" feel
        const jX = Math.sin(Date.now() * 0.05 + s.jitter) * 2;
        const jY = Math.cos(Date.now() * 0.06 + s.jitter) * 2;

        // Draw Fuzz (outer shadow)
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#000';
        
        // Draw Soot Sprite Body
        ctx.fillStyle = '#111';
        ctx.beginPath();
        ctx.arc(s.x + jX, s.y + jY, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Spike details
        ctx.strokeStyle = '#111';
        ctx.lineWidth = 2;
        for(let i=0; i<8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Date.now()*0.01;
            ctx.beginPath();
            ctx.moveTo(s.x + jX, s.y + jY);
            ctx.lineTo(s.x + jX + Math.cos(ang)*(s.r+4), s.y + jY + Math.sin(ang)*(s.r+4));
            ctx.stroke();
        }

        // Eyes (white circles)
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(s.x + jX - 4, s.y + jY - 2, 3.5, 0, Math.PI * 2);
        ctx.arc(s.x + jX + 4, s.y + jY - 2, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(s.x + jX - 4 + (s.vx*2), s.y + jY - 2 + (s.vy*2), 1.5, 0, Math.PI * 2);
        ctx.arc(s.x + jX + 4 + (s.vx*2), s.y + jY - 2 + (s.vy*2), 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-slate-900 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-slate-700 text-5xl font-black uppercase tracking-[0.5em] opacity-40">Shadow Seekers</h2>
      </div>
    </div>
  );
};

export default SootSprites;