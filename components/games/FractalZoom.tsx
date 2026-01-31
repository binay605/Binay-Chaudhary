import React, { useRef, useEffect, useState } from 'react';

const FractalZoom: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState({ x: -0.5, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400; // Low res for performance
    canvas.height = 400;

    const drawMandelbrot = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const maxIter = 50;

      for (let x = 0; x < canvas.width; x++) {
        for (let y = 0; y < canvas.height; y++) {
          let cx = center.x + (x - canvas.width / 2) * (4 / (canvas.width * zoom));
          let cy = center.y + (y - canvas.height / 2) * (4 / (canvas.height * zoom));
          
          let zx = 0, zy = 0, i = 0;
          while (zx * zx + zy * zy < 4 && i < maxIter) {
            let tmp = zx * zx - zy * zy + cx;
            zy = 2 * zx * zy + cy;
            zx = tmp;
            i++;
          }

          const p = (x + y * canvas.width) * 4;
          imageData.data[p] = (i * 5) % 255;
          imageData.data[p + 1] = (i * 10) % 255;
          imageData.data[p + 2] = (i * 20) % 255;
          imageData.data[p + 3] = 255;
        }
      }
      ctx.putImageData(imageData, 0, 0);
    };

    drawMandelbrot();
  }, [zoom, center]);

  return (
    <div className="h-full w-full bg-indigo-950 flex flex-col items-center justify-center p-8 overflow-hidden">
      <div className="relative group border-4 border-white/20 rounded-3xl overflow-hidden shadow-2xl">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full max-w-[600px] aspect-square cursor-zoom-in" 
          onClick={() => setZoom(z => z * 1.5)}
        />
        <div className="absolute inset-0 bg-indigo-900/10 pointer-events-none group-hover:bg-transparent transition-colors"></div>
      </div>
      <div className="mt-8 text-center text-indigo-200">
        <h2 className="text-xl font-bold">Infinite Depth</h2>
        <p className="text-sm opacity-60">Click to dive deeper into the fractal sea.</p>
        <button 
          onClick={() => { setZoom(1); setCenter({x:-0.5, y:0}); }}
          className="mt-4 px-4 py-1 bg-white/10 hover:bg-white/20 rounded-full text-xs transition"
        >
          RESET VOYAGE
        </button>
      </div>
    </div>
  );
};

export default FractalZoom;