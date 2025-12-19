// @ts-nocheck
import { useEffect, useRef } from 'react';

export default function GlobalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Gradient mesh animation
    let time = 0;
    const animate = () => {
      time += 0.005;
      
      // Create animated gradient
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.3 + Math.sin(time) * 100,
        canvas.height * 0.3 + Math.cos(time) * 100,
        0,
        canvas.width * 0.3,
        canvas.height * 0.3,
        canvas.width * 0.8
      );
      gradient1.addColorStop(0, 'rgba(57, 111, 151, 0.15)');
      gradient1.addColorStop(0.5, 'rgba(145, 48, 174, 0.1)');
      gradient1.addColorStop(1, 'rgba(57, 111, 151, 0.05)');

      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.7 + Math.cos(time * 0.8) * 150,
        canvas.height * 0.7 + Math.sin(time * 0.8) * 150,
        0,
        canvas.width * 0.7,
        canvas.height * 0.7,
        canvas.width * 0.9
      );
      gradient2.addColorStop(0, 'rgba(145, 48, 174, 0.12)');
      gradient2.addColorStop(0.5, 'rgba(57, 111, 151, 0.08)');
      gradient2.addColorStop(1, 'rgba(145, 48, 174, 0.03)');

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw gradients
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <>
      {/* Animated Canvas Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ mixBlendMode: 'multiply' }}
      />
      
      {/* Pattern Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 100 0 L 0 0 0 100' fill='none' stroke='%23396f97' stroke-width='1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)'/%3E%3C/svg%3E")`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Animated Gradient Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl opacity-20 animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(57, 111, 151, 0.4) 0%, transparent 70%)',
            top: '10%',
            left: '10%',
            animationDelay: '0s',
            animationDuration: '8s',
          }}
        />
        <div 
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl opacity-15 animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(145, 48, 174, 0.4) 0%, transparent 70%)',
            bottom: '15%',
            right: '15%',
            animationDelay: '2s',
            animationDuration: '10s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-10 animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(57, 111, 151, 0.3) 0%, transparent 70%)',
            top: '50%',
            right: '10%',
            animationDelay: '4s',
            animationDuration: '12s',
          }}
        />
        <div 
          className="absolute w-[450px] h-[450px] rounded-full blur-3xl opacity-12 animate-float"
          style={{
            background: 'radial-gradient(circle, rgba(145, 48, 174, 0.3) 0%, transparent 70%)',
            bottom: '20%',
            left: '20%',
            animationDelay: '1s',
            animationDuration: '9s',
          }}
        />
      </div>

      {/* Subtle Noise Texture */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated Lines */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#396f97" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#9130ae" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#396f97" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path
            d="M 0,200 Q 200,100 400,200 T 800,200 T 1200,200"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            className="animate-gradient"
            style={{ animation: 'gradient 10s ease infinite' }}
          />
          <path
            d="M 0,400 Q 200,300 400,400 T 800,400 T 1200,400"
            stroke="url(#lineGradient)"
            strokeWidth="1"
            fill="none"
            className="animate-gradient"
            style={{ animation: 'gradient 12s ease infinite', animationDelay: '2s' }}
          />
        </svg>
      </div>

      {/* Radial Gradient Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(57, 111, 151, 0.02) 100%)',
        }}
      />
    </>
  );
}

