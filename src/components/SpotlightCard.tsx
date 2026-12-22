import React, { useRef, useState } from 'react';
import { AccentTone } from '../data/portfolio';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: AccentTone;
  onClick?: () => void;
  as?: 'div' | 'article' | 'button';
}

export function SpotlightCard({
  children,
  className = '',
  accent = 'cyan',
  onClick,
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const spotlightColor =
    accent === 'violet'
      ? 'rgba(123, 97, 255, 0.22)'
      : accent === 'mixed'
        ? 'rgba(0, 240, 255, 0.16)'
        : 'rgba(0, 240, 255, 0.19)';

  const borderColor =
    accent === 'violet'
      ? 'rgba(123, 97, 255, 0.55)'
      : accent === 'mixed'
        ? 'rgba(123, 97, 255, 0.45)'
        : 'rgba(0, 240, 255, 0.5)';

  const secondaryColor =
    accent === 'violet' ? 'rgba(0, 240, 255, 0.08)' : 'rgba(123, 97, 255, 0.08)';

  const baseClasses = `group relative rounded-2xl p-[1px] transition-transform duration-300 ${
    onClick ? 'cursor-pointer text-left' : ''
  } ${className}`;

  const content = (
    <>
      {/* 1px subtle translucent gradient border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.12] via-white/[0.04] to-white/[0.02] transition-opacity duration-300"
      />
      {/* Illuminated border following mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${borderColor}, transparent 68%)`,
        }}
      />
      {/* Inner glassmorphic surface */}
      <div className="glass-surface relative h-full w-full overflow-hidden rounded-[15px]">
        {/* Subtle inner spotlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0,
            background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, ${secondaryColor} 38%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    </>
  );

  const sharedProps = {
    onMouseMove: handleMouseMove,
    onMouseEnter: () => setActive(true),
    onMouseLeave: () => setActive(false),
    onClick,
    className: baseClasses,
  };

  if (as === 'article') {
    return (
      <article ref={ref} {...sharedProps}>
        {content}
      </article>
    );
  }

  return (
    <div ref={ref} {...sharedProps}>
      {content}
    </div>
  );
}
