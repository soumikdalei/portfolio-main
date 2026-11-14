import React, { useEffect, useState } from 'react';

export default function AmbientBackground() {
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Blueprint Grid Lattice */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      {/* Interactive Cursor Spotlight */}
      <div
        className="hidden md:block absolute w-[600px] h-[600px] rounded-full transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 opacity-25 blur-3xl"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(139,92,246,0.15) 45%, transparent 70%)',
        }}
      />

      {/* Atmospheric Ambient Glows */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cobalt-600/10 rounded-full blur-[140px]" />
      <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-neural-600/10 rounded-full blur-[160px]" />
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-cobalt-500/10 rounded-full blur-[130px]" />
    </div>
  );
}
