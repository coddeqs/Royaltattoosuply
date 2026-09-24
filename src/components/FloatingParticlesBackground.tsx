import React, { useMemo } from 'react';

export const FloatingParticlesBackground: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${(i * 5.5 + Math.random() * 4) % 100}%`,
      top: `${(i * 7.2 + Math.random() * 5) % 100}%`,
      size: `${2 + (i % 3) * 1.5}px`,
      duration: `${15 + (i % 10) * 3}s`,
      delay: `${(i % 5) * 1.5}s`,
      opacity: 0.15 + (i % 4) * 0.08,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[#f5d77f] blur-[1px] animate-pulse"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};
