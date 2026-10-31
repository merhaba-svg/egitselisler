import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light' | 'dark';
  showText?: boolean;
  layout?: 'horizontal' | 'vertical';
}

const Logo: React.FC<LogoProps> = ({ 
  className = "w-auto h-auto max-w-[210px] sm:max-w-[240px] md:max-w-[260px] max-h-12",
}) => {
  return (
    <img
      src="/egitselisler-logo-01.png"
      alt="Eğitsel İşler Akademisi"
      className={`brand-logo ${className}`}
      style={{
        width: 'auto',
        height: 'auto',
        maxWidth: '100%',
        objectFit: 'contain'
      }}
    />
  );
};

export default Logo;
