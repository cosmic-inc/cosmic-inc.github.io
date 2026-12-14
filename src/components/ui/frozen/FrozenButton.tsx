import { forwardRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { FrozenCrystals } from './FrozenCrystals';

export type FrostLevel = 'light' | 'medium' | 'heavy';

export interface FrozenButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  frost?: FrostLevel;
  crystals?: boolean;
  active?: boolean;
  icon?: ReactNode;
  variant?: 'pill' | 'rounded';
}

const FROST_CLASS_MAP: Record<FrostLevel, string> = {
  light: 'frozen-frost-light',
  medium: 'frozen-frost-medium',
  heavy: 'frozen-frost-heavy',
};

export const FrozenButton = forwardRef<HTMLButtonElement, FrozenButtonProps>(
  function FrozenButton(
    {
      frost = 'medium',
      crystals = true,
      active = false,
      icon,
      variant = 'pill',
      className = '',
      children,
      onPointerMove,
      onPointerLeave,
      type = 'button',
      ...rest
    },
    ref
  ) {
    const radiusClass = variant === 'pill' ? 'rounded-full' : 'rounded-2xl';
    const frostClass = FROST_CLASS_MAP[frost];

    const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      onPointerMove?.(e);
    };

    const handlePointerLeave = (e: PointerEvent<HTMLButtonElement>) => {
      e.currentTarget.style.setProperty('--mouse-x', '50%');
      e.currentTarget.style.setProperty('--mouse-y', '50%');
      onPointerLeave?.(e);
    };

    return (
      <button
        ref={ref}
        type={type}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`frozen-surface frozen-btn ${frostClass} ${radiusClass} relative inline-flex items-center justify-center gap-2 overflow-hidden font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90 disabled:pointer-events-none disabled:opacity-50 ${
          active ? 'frozen-pill-active' : ''
        } ${className}`}
        {...rest}
      >
        {crystals && <FrozenCrystals subtle={frost === 'light'} />}
        {icon && <span className="relative z-10 inline-flex shrink-0">{icon}</span>}
        {children !== undefined && children !== null && (
          <span className="relative z-10 inline-flex items-center gap-2">
            {children}
          </span>
        )}
      </button>
    );
  }
);
