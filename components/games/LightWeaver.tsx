import React, { useRef, useEffect } from 'react';

const LightWeaver: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const nodes: any[] = [];
    const maxNodes = 12;
    for (let i = 0; i < maxNodes; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    let mx = -1000, my = -1000;

    const animate = () => {
      ctx.fillStyle = '#083344'; // Deep cyan void
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((n, i) => {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.sqrt((n.x - n2.x)**2 + (n.y - n2.y)**2);
          if (dist < 300) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${1 - dist / 300})`;
            ctx.lineWidth = (1 - dist / 300) * 2;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        // Mouse connection
        const mDist = Math.sqrt((n.x - mx)**2 + (n.y - my)**2);
        if (mDist < 250) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${1 - mDist / 250})`;
          ctx.lineWidth = (1 - mDist / 250) * 4;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }

        // Draw Node
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#22d3ee';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      mx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-cyan-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-none" />
      <div className="absolute top-8 w-full text-center pointer-events-none text-cyan-400 opacity-50 uppercase tracking-[1em] text-xs">
        The Geometry of Light
      </div>
    </div>
  );
};

export default LightWeaver;