import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}) => {
  const logoSizes = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14 md:w-16 md:h-16',
    lg: 'w-20 h-20 md:w-24 md:h-24',
  };

  return (
    <img
      src="/logo.jpg"
      alt="Riri's Closet"
      className={`${logoSizes[size]} rounded-full object-cover object-center bg-white border border-[#EAE2D6] shadow-xs transition-transform hover:scale-105 duration-300 ${className}`}
    />
  );
};
