import { useState } from 'react';
import { IMAGE_MANIFEST } from '@/data/images';

interface BrandCrestProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandCrest({ size = 'md', className = '' }: BrandCrestProps) {
  const [imgError, setImgError] = useState(false);

  const dims =
    size === 'lg'
      ? 'h-20 w-20 sm:h-24 sm:w-24'
      : size === 'sm'
        ? 'h-10 w-10'
        : 'h-12 w-12';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-full bg-[#FBF6EF] p-1 ring-1 ring-[#C7A66A]/60 shadow-sm overflow-hidden ${dims} ${className}`}
    >
      {!imgError ? (
        <img
          src={IMAGE_MANIFEST.logo.src}
          alt={IMAGE_MANIFEST.logo.alt}
          onError={() => setImgError(true)}
          className="h-full w-full rounded-full object-contain"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-label="The Regency PU College Crest">
          <circle cx="32" cy="32" r="29" fill="#FBF6EF" stroke="#C7A66A" strokeWidth="1.5" />
          <text
            x="32"
            y="38"
            textAnchor="middle"
            fontFamily="Cormorant Garamond, serif"
            fontSize="26"
            fontWeight="700"
            fill="#702C3B"
          >
            R
          </text>
        </svg>
      )}
    </div>
  );
}
