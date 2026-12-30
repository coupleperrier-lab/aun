import React from 'react';
import Image from 'next/image';

interface CareiLogoProps {
  variant?: 'dark' | 'light';
  logoImage?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Official brand logo for ROULEZ UTILITAIRES using the real asset
 * with optional custom DB image override.
 */
export default function CareiLogo({
  variant = 'dark',
  logoImage,
  compact = false,
  className = '',
}: CareiLogoProps) {
  void variant;
  const hasCustomLogo =
    Boolean(logoImage) &&
    logoImage !== '/logo.png' &&
    logoImage !== '/logo.jpg' &&
    !logoImage?.includes('logo-flame') &&
    !logoImage?.includes('carei-containers-logo') &&
    !logoImage?.includes('04f3dbe36394a59ac94b');

  const src =
    hasCustomLogo && logoImage
      ? logoImage
      : '/images/logo-roulez-utilitaire.png';

  return (
    <Image
      src={src}
      alt="ROULEZ UTILITAIRES"
      width={150}
      height={40}
      className={`object-contain w-auto ${compact ? 'h-6 sm:h-7' : 'h-7 sm:h-8'} ${className}`}
      priority
    />
  );
}
