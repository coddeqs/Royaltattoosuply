import React, { useState, useEffect } from 'react';

interface SitePreloaderProps {
  minDuration?: number;
  onFinish?: () => void;
}

export const SitePreloader: React.FC<SitePreloaderProps> = ({
  minDuration = 1000,
  onFinish,
}) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isDone, setIsDone] = useState(() => {
    try {
      return sessionStorage.getItem('royal_preloader_seen') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (isDone) return;
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(100, Math.floor((elapsed / minDuration) * 100));
      setProgress(currentProgress);

      if (elapsed >= minDuration) {
        clearInterval(interval);
        setIsFading(true);
        setTimeout(() => {
          setIsDone(true);
          try {
            sessionStorage.setItem('royal_preloader_seen', 'true');
          } catch {}
          if (onFinish) onFinish();
        }, 450);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [minDuration, onFinish, isDone]);

  if (isDone) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#07080b] flex flex-col items-center justify-center transition-all duration-500 ease-out select-none ${
        isFading ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,155,39,0.15),transparent_70%)] pointer-events-none" />

      <div className="relative flex flex-col items-center z-10 px-4">
        {/* Animated Golden Frame around Logo */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center mb-6">
          {/* Outer Pulsing Glow */}
          <div className="absolute inset-0 rounded-2xl border border-amber-500/25 animate-pulse" />

          {/* SVG Rotating Dash Ring */}
          <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none animate-spin" style={{ animationDuration: '12s' }} viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="#c59b27"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              opacity="0.6"
            />
          </svg>

          {/* Center Logo Box */}
          <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#c59b27]/60 shadow-[0_0_30px_rgba(197,155,39,0.3)] bg-black p-0.5">
            <img
              src="/royal_logo.png"
              alt="Royal Arte e Joias"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Brand Text */}
        <div className="text-center space-y-1">
          <h1 className="text-lg sm:text-xl font-black font-['Cinzel'] uppercase tracking-[0.25em] text-[#f2efeb]">
            Royal Arte e Joias
          </h1>
          <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.3em] text-[#c59b27]">
            Supply • Tatuagem • Piercing
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-48 sm:w-56 mt-6">
          <div className="h-[2px] w-full bg-neutral-800 rounded-full overflow-hidden relative">
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-[#f4be18] to-amber-200 transition-all duration-75 ease-out shadow-[0_0_12px_rgba(244,190,24,0.9)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 mt-2">
            <span>{progress < 40 ? 'Carregando acervo...' : progress < 85 ? 'Sincronizando materiais...' : 'Pronto'}</span>
            <span className="font-bold text-amber-400">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
