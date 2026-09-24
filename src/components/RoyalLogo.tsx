import React from 'react';

interface RoyalLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
}

export const RoyalLogo: React.FC<RoyalLogoProps> = ({
  size = 'md',
  className = '',
  showText = false,
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Square Gothic Emblem */}
      <div className={`relative ${sizeMap[size]} rounded-xl overflow-hidden border border-[#c59b27]/40 shadow-lg shadow-black/80 flex items-center justify-center bg-[#090a0e] group-hover:border-[#f5d77f]/80 transition-all duration-300`}>
        <img
          src="/royal_logo.png"
          alt="Royal Arte e Joias • Logo"
          className="w-full h-full object-cover filter contrast-110 brightness-105"
        />
        {/* Subtle golden corner sparkles */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-['Cinzel'] text-lg sm:text-xl font-black tracking-wider text-white">
            ROYAL
          </span>
          <span className="font-['Cinzel'] text-[10px] sm:text-xs font-semibold tracking-widest text-[#c59b27] uppercase -mt-1">
            ARTE E JOIAS
          </span>
        </div>
      )}
    </div>
  );
};
