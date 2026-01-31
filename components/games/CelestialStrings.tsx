import React, { useRef, useEffect, useState } from 'react';

const CelestialStrings: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 64;

    const numStrings = 10;
    const strings: any[] = [];
    const scale = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25];

    for (let i = 0; i < numStrings; i++) {
      strings.push({
        y: (canvas.height / (numStrings + 1)) * (i + 1),
        offset: 0,
        v: 0,
        freq: scale[i]
      });
    }

    const playTone = (freq: number) => {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const c = audioCtxRef.current;
      if (c.state === 'suspended') c.resume();
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, c.currentTime);
      gain.gain.setValueAtTime(0.05, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 2);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + 2);
    };

    let lastMy = -1;

    const animate = () => {
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      strings.forEach(s => {
        const force = -s.offset * 0.1;
        s.v += force;
        s.v *= 0.94;
        s.offset += s.v;

        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 2 + Math.abs(s.offset) * 0.05;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#6366f1';
        ctx.beginPath();
        ctx.moveTo(0, s.y);
        ctx.quadraticCurveTo(canvas.width / 2, s.y + s.offset, canvas.width, s.y);
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    const handleMove = (e: any) => {
      const rect = canvas.getBoundingClientRect();
      const my = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

      strings.forEach(s => {
        if ((lastMy < s.y && my >= s.y) || (lastMy > s.y && my <= s.y)) {
          s.offset = (my - lastMy) * 10;
          playTone(s.freq);
        }
      });
      lastMy = my;
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);
    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="h-full w-full bg-indigo-950 overflow-hidden relative">
      <canvas ref={canvasRef} className="w-full h-full cursor-ns-resize" />
      <div className="absolute bottom-12 w-full text-center pointer-events-none text-indigo-300 font-bold uppercase tracking-widest text-xs">
        Swipe to Pluck the Void
      </div>
    </div>
  );
};

export default CelestialStrings;