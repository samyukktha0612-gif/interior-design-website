import React from 'react';

/**
 * Official B-Tree Interior and Exteriors Logo.
 * Preserves the exact uploaded raster logo (/logo.jpeg) proportions, design, and colors.
 * Uses subtle overflow clipping (scale 1.04) solely to conceal the thin black outer edge
 * from the source JPEG frame while displaying the full artwork faithfully.
 */
export default function BrandLogo({ className = '', size = 'md' }) {
  const sizes = {
    sm: 'h-10 w-10 sm:h-11 sm:w-11',
    md: 'h-11 w-11 sm:h-12 sm:w-12',
    lg: 'h-20 w-20 sm:h-24 sm:w-24',
    xl: 'h-28 w-28 sm:h-32 sm:w-32',
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#393B31] shrink-0 select-none ${sizes[size] || sizes.md} ${className}`}
    >
      <img
        src="/logo.jpeg"
        alt="B-Tree Interior and Exteriors Official Logo"
        className="h-full w-full object-contain scale-[1.05]"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
