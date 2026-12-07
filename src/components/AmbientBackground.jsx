import React, { useEffect, useState } from 'react';

const AmbientBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-zinc-50 dark:bg-[#07080a] transition-colors duration-300">
      {/* Subtle architectural coordinate grid */}
      <div className="absolute inset-0 bg-architectural-grid opacity-80 dark:opacity-100" />

      {/* Top atmospheric precision glow */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-sky-500/[0.07] dark:bg-sky-400/[0.06] blur-[120px]" />

      {/* Cursor-following subtle radial spotlight */}
      <div
        className="hidden md:block absolute w-[520px] h-[520px] rounded-full blur-[110px] transition-transform duration-300 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.08) 0%, rgba(56, 189, 248, 0) 70%)',
          transform: `translate3d(${mousePosition.x - 260}px, ${mousePosition.y - 260}px, 0)`,
        }}
      />
    </div>
  );
};

export default AmbientBackground;
