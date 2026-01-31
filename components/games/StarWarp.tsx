import React, { useRef, useEffect } from 'react';
import { useZenFeedback } from '../../hooks/useZenFeedback';

const StarWarp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { playChime, getCtx } = useZenFeedback();
  const humRef = useRef<any>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const stars: Star[] = [];
    const count = 500;
    let speed = 0.4;
    let targetSpeed = 0.4;

    class Star {
      x: number; y: number; z: number; prevZ: number;
      constructor() { this.reset(); }
      reset() {
        this.x = (Math.random() - 0.5) * canvas!.width * 4;
        this.y = (Math.random() - 0.5) * canvas!.height * 4;
        this.z = Math.random() * canvas!.width;
        this.prevZ = this.z;
      }
      update() {
        this.prevZ = this.z;
        this.z -= speed;
        if (this.z <= 0) this.reset();
      }
      draw(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
        const sx = (this.x / this.z) * 100 + cx;
        const sy = (this.y / this.z) * 100 + cy;
        const px = (this.x / this.prevZ) * 100 + cx;
        const py = (this.y / this.prevZ) * 100 + cy;
        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, 1 - this.z / canvas!.width)})`;
        ctx.lineWidth = Math.max(1, (1 - this.z / canvas!.width) * 4);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, sy); ctx.stroke();
      }
    }

    for (let i = 0; i < count; i++) stars.push(new Star());

    // Setup engine hum
    const audio = getCtx();
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, audio.currentTime);
    gain.gain.setValueAtTime(0.02, audio.currentTime);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start();
    humRef.current = { osc, gain };

    const animate = () => {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      speed += (targetSpeed - speed) * 0.05;
      
      // Update engine sound based on speed
      if (humRef.current) {
        humRef.current.osc.frequency.setTargetAtTime(60 + speed * 15, audio.currentTime, 0.1);
        humRef.current.gain.gain.setTargetAtTime(0.01 + (speed / 10) * 0.05, audio.currentTime, 0.1);
      }

      stars.forEach(s => {
        s.update();
        s.draw(ctx, canvas.width / 2, canvas.height / 2);
      });
      requestAnimationFrame(animate);
    };

    const handleDown = () => { targetSpeed = 15; };
    const handleUp = () => { targetSpeed = 0.4; };
    canvas.addEventListener('mousedown', handleDown);
    canvas.addEventListener('mouseup', handleUp);
    canvas.addEventListener('touchstart', handleDown);
    canvas.addEventListener('touchend', handleUp);

    const animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      osc.stop();
      osc.disconnect();
    };
  }, []);

  return (
    <div className="h-full w-full bg-slate-950 overflow-hidden relative game-transition-enter">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute top-12 w-full text-center pointer-events-none">
        <h2 className="text-white/10 text-[15vw] font-black uppercase tracking-tighter leading-none">Void</h2>
      </div>
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-slate-500 font-bold uppercase tracking-[1em] text-[10px]">
        Hold to accelerate into forever.
      </div>
    </div>
  );
};

export default StarWarp;