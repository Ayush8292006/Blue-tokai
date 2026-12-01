import React from 'react';
import { Link } from 'react-router-dom';

export function PeacockEye({ className = 'w-5 h-5', stroke = 'currentColor', accent = '#0A7B73' }) {
  return (
    <svg
      viewBox="0 0 36 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 12C6.5 4.2 12.2 1.5 18 1.5C23.8 1.5 29.5 4.2 34 12C29.5 19.8 23.8 22.5 18 22.5C12.2 22.5 6.5 19.8 2 12Z"
        stroke={stroke}
        strokeWidth="1.15"
      />
      <path
        d="M8.5 12C11.2 7.5 14.5 5.8 18 5.8C21.5 5.8 24.8 7.5 27.5 12C24.8 16.5 21.5 18.2 18 18.2C14.5 18.2 11.2 16.5 8.5 12Z"
        stroke={accent}
        strokeWidth="1.15"
      />
      <circle cx="18" cy="12" r="2.6" fill={stroke} />
    </svg>
  );
}

export function RoastDots({ level = 3, max = 5, light = false, showLabel, roastName }) {
  return (
    <div className="inline-flex items-center gap-2" aria-label={`Roast level ${level} of ${max}`}>
      <span className="inline-flex items-center gap-1">
        {Array.from({ length: max }).map((_, idx) => {
          const filled = idx < level;
          return (
            <span
              key={idx}
              className={`block w-1.5 h-1.5 rounded-full transition-colors ${
                filled
                  ? light
                    ? 'bg-[#C89B5E]'
                    : 'bg-[#6B4A35]'
                  : light
                  ? 'border border-[#FAF7F2]/30'
                  : 'border border-[#0B0A09]/25'
              }`}
            />
          );
        })}
      </span>
      {showLabel && roastName && (
        <span className={`mono-data text-[10px] ${light ? 'text-[#FAF7F2]/70' : 'text-[#7A7268]'}`}>
          {roastName}
        </span>
      )}
    </div>
  );
}

export function EditorialButton({
  children,
  to,
  href,
  onClick,
  variant = 'tokai',
  className = '',
  type = 'button',
  ...rest
}) {
  const base =
    variant === 'tokai'
      ? 'btn-editorial btn-tokai px-6 py-3.5 text-sm font-medium tracking-wide'
      : variant === 'tokai-dark'
      ? 'btn-editorial btn-tokai-dark px-6 py-3.5 text-sm font-medium tracking-wide'
      : variant === 'crema'
      ? 'btn-editorial btn-crema px-6 py-3.5 text-sm font-medium tracking-wide'
      : variant === 'outline-light'
      ? 'btn-editorial border border-[#FAF7F2]/35 text-[#FAF7F2] hover:border-[#1B45C8] px-6 py-3.5 text-sm font-medium tracking-wide'
      : 'btn-editorial border border-[#0B0A09]/20 text-[#0B0A09] hover:text-[#FAF7F2] hover:border-[#1B45C8] px-6 py-3.5 text-sm font-medium tracking-wide';

  const inner = (
    <span className="btn-roll-wrap">
      <span className="btn-roll-inner">
        <span>{children}</span>
        <span className="btn-roll-clone" aria-hidden="true">
          {children}
        </span>
      </span>
    </span>
  );

  if (to) {
    return (
      <Link to={to} className={`${base} ${className}`} {...rest}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={`${base} ${className}`} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`} {...rest}>
      {inner}
    </button>
  );
}
