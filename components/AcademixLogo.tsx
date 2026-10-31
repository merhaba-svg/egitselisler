import React from 'react';

interface AcademixLogoProps {
  className?: string;
  variant?: 'default' | 'white' | 'dark';
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: React.CSSProperties;
}

export const AcademixLogo: React.FC<AcademixLogoProps> = ({
  className = '',
  variant = 'default',
  showSubtitle = false,
  size = 'md',
  style,
}) => {
  const isWhite = variant === 'white';

  // Boyut standartları
  const heightClasses = {
    sm: 'h-6 sm:h-7',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-10',
    xl: 'h-11 sm:h-12',
  };

  const currentHeight = heightClasses[size] || heightClasses.md;

  return (
    <div className={`inline-flex items-center select-none ${className}`} style={style}>
      <img
        src="/images/partners/academix-logo.png"
        onError={(e) => {
          // Fallback to direct URL if needed
          const target = e.currentTarget;
          if (target.src.indexOf('https://www.academix.com.tr') === -1) {
            target.src = 'https://www.academix.com.tr/assets/img/public/logo.png';
          }
        }}
        alt="Academix Yurtdışı Eğitim Danışmanlık"
        title="Academix Yurtdışı Eğitim Danışmanlık"
        className={`${currentHeight} w-auto object-contain ${
          isWhite ? 'brightness-0 invert drop-shadow-sm' : ''
        }`}
        loading="lazy"
      />
    </div>
  );
};

export default AcademixLogo;


