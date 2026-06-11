import React from 'react';

interface NCSLogoProps {
  className?: string;
  showTagline?: boolean;
  color?: string; // Tailwind text color class, e.g., "text-neutral-900" or "text-white"
}

export const NCSLogo: React.FC<NCSLogoProps> = ({
  className = "w-full max-w-[280px]",
  showTagline = true,
  color = "text-neutral-900",
}) => {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className} ${color} transition-colors duration-300`}>
      {/* Pristine, geometric premium crown icon for NCS GALLERY */}
      <svg 
        className="w-14 h-14 md:w-16 md:h-16 mb-2 text-current" 
        viewBox="0 0 100 80" 
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left sharp wing (N element) */}
        <polygon points="20,48 40,24 48,34 33,56 23,56" className="opacity-95" />
        
        {/* Center crown peak (C element) */}
        <polygon points="50,14 66,38 50,31 34,38" className="opacity-100" />
        
        {/* Right sharp wing (S element) */}
        <polygon points="80,48 60,24 52,34 67,56 77,56" className="opacity-95" />
        
        {/* Bottom anchor facet */}
        <polygon points="36,60 50,42 64,60 50,74" className="opacity-90" />
      </svg>
      
      <div className="flex flex-col items-center font-sans uppercase text-center leading-none">
        <span className="text-xl md:text-2xl font-black tracking-[0.25em] text-current">
          NCS
        </span>
        <span className="text-[10px] md:text-xs font-bold tracking-[0.45em] text-current/75 mt-1 block">
          GALLERY
        </span>
        
        {showTagline && (
          <div className="mt-2.5 flex items-center gap-1.5 opacity-60">
            <span className="h-[1px] w-3 bg-current"></span>
            <span className="text-[8px] tracking-[0.18em] font-medium text-current uppercase whitespace-nowrap">
              Premium Streetwear Culture
            </span>
            <span className="h-[1px] w-3 bg-current"></span>
          </div>
        )}
      </div>
    </div>
  );
};

