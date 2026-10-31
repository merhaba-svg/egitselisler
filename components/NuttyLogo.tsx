import React from 'react';

interface NuttyLogoProps {
  className?: string;
  variant?: 'default' | 'white';
  showSubtitle?: boolean;
}

export const NuttyLogo: React.FC<NuttyLogoProps> = ({
  className = 'h-10',
  variant = 'default',
  showSubtitle = false,
}) => {
  const isWhite = variant === 'white';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Nutty Scientists Badge Icon */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 border-2 border-yellow-300 shadow-sm flex items-center justify-center text-slate-950 font-black text-xs flex-shrink-0">
        <span className="tracking-tighter font-extrabold text-[13px]">NS</span>
      </div>

      <div className="flex flex-col justify-center text-left leading-none">
        <div className="flex items-center tracking-tight">
          <span
            className={`font-black text-lg sm:text-xl tracking-tighter ${
              isWhite ? 'text-white' : 'text-slate-900'
            }`}
          >
            nutty
          </span>
          <span className="font-black text-lg sm:text-xl tracking-tighter text-amber-500 ml-1">
            scientists
          </span>
        </div>

        {showSubtitle && (
          <span
            className={`text-[9px] sm:text-[10px] font-black uppercase tracking-widest mt-1 ${
              isWhite ? 'text-amber-200' : 'text-slate-500'
            }`}
          >
            Bilim & STEAM Partnerimiz
          </span>
        )}
      </div>
    </div>
  );
};

export default NuttyLogo;
