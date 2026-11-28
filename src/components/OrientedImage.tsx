import React from 'react';

interface OrientedImageProps {
  src: string;
  alt: string;
  rotateDeg?: 0 | 90 | -90 | 180;
  fit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  onClick?: () => void;
}

export const OrientedImage: React.FC<OrientedImageProps> = ({
  src,
  alt,
  rotateDeg = 0,
  fit = 'cover',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  onClick,
}) => {
  const isQuarterTurn = rotateDeg === 90 || rotateDeg === -90;
  const objectFitClass = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (isQuarterTurn) {
    return (
      <div
        onClick={onClick}
        className={`relative overflow-hidden ${className}`}
        style={{ containerType: 'size' }}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          className={`absolute top-1/2 left-1/2 max-w-none object-center ${objectFitClass} ${imgClassName}`}
          style={{
            width: '100cqh',
            height: '100cqw',
            transform: `translate(-50%, -50%) rotate(${rotateDeg}deg)`,
          }}
        />
      </div>
    );
  }

  return (
    <div onClick={onClick} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-center ${objectFitClass} ${imgClassName}`}
        style={rotateDeg === 180 ? { transform: 'rotate(180deg)' } : undefined}
      />
    </div>
  );
};
