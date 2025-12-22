import React from 'react';

interface PngIconProps {
  src: string;
  size?: number;
  alt?: string;
}

export const PngIcon: React.FC<PngIconProps> = ({
  src,
  size = 20,
  alt = 'icon',
}) => {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="object-contain"
    />
  );
};
