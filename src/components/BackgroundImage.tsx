'use client';

import { useState } from 'react';

interface BackgroundImageProps {
  src: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  containerClassName?: string;
}

export default function BackgroundImage({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  containerClassName = 'opacity-[0.04]',
}: BackgroundImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      {state === 'error' ? (
        <div
          className={`w-full h-full ${containerClassName}`}
          style={{
            background: 'linear-gradient(135deg, rgba(212,168,67,0.03) 0%, transparent 50%, rgba(18,18,22,1) 100%)',
          }}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-1000 ${state === 'loaded' ? containerClassName : 'opacity-0'} ${imgClassName}`}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
        />
      )}
    </div>
  );
}
