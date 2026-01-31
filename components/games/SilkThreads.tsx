import React, { useRef, useEffect } from 'react';

const SilkThreads: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const strings: any[] = [];
    const count = 15;
    for(let i=0; i<count; i++) {
      strings.push({
        y: (canvas.height / (count + 1)) * (i + 1),
        offset: 0,
        v: 0
      });
    }

    let my = -100;
    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      my = (e.clientY || e.touches?.[0]?.clientY - 64) || my;
    };

    const animate = () => {
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      strings.forEach((s, i) => {
        const dy = my - s.y;
        if (Math.abs(dy) < 50) {
          s.offset = dy;
          s.v = 0;
        } else {
          const force = -s.offset * 0.1;
          s.v += force;
          s.v *= 0.92;
          s.offset += s.v;
        }

        ctx.strokeStyle = `hsla(${260 + i * 5}, 70%, 70%, 0.4)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, s.y);
        ctx.quadraticCurveTo(canvas.width / 2, s.y + s.offset * 2, canvas.width, s.y);
        ctx.stroke();

        // Glow
        ctx.strokeStyle = `hsla(${260 + i * 5}, 100%, 80%, 0.1)`;
        ctx.lineWidth = 10;
        ctx.stroke();
      });

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="h-full w-full bg-indigo-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-ns-resize" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-indigo-400 font-bold uppercase tracking-[0.4em] text-xs">
        Vibration of Silk
      </div>
    </div>
  );
};

export default SilkThreads;