import { useState } from 'react';
import { RzdxBeeMark } from './RzdxLogo';

interface StudioMediaProps {
  src?: string;
  alt: string;
  code?: string;
  title?: string;
  className?: string;
  imgClassName?: string;
}

export function StudioMedia({
  src,
  alt,
  code,
  title,
  className = '',
  imgClassName = '',
}: StudioMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#16161C] via-[#0F0F13] to-[#09090B] p-6 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(245, 158, 11, 0.24), transparent 55%), linear-gradient(to right, rgba(245, 158, 11, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 158, 11, 0.08) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 28px 28px, 28px 28px',
          }}
        />
        <div className="relative flex items-center justify-between">
          <RzdxBeeMark className="h-7 w-7 opacity-85" />
          {code && (
            <span className="font-mono text-xs tracking-widest text-amber-300/75">
              {code}
            </span>
          )}
        </div>
        {title && (
          <div className="relative mt-auto pt-8">
            <p className="font-display text-lg font-semibold tracking-tight text-zinc-100">
              {title}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#121216] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
