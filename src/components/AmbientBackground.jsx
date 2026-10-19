import React, { useEffect, useState } from 'react';

const AmbientBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#09090b]">
      {/* Subtle, soft ambient spotlight following cursor */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[130px] transition-all duration-300 ease-out pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
          left: `${mousePosition.x - 300}px`,
          top: `${mousePosition.y - 300}px`,
        }}
      />

      {/* Gentle, calm ambient glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[400px] bg-zinc-800/10 rounded-full blur-[140px] pointer-events-none" />
    </div>
  );
};

export default AmbientBackground;
