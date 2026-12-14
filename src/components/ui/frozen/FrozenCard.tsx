import { forwardRef, type HTMLAttributes } from 'react';
import { FrozenCrystals } from './FrozenCrystals';
import type { FrostLevel } from './FrozenButton';

export interface FrozenCardProps extends HTMLAttributes<HTMLDivElement> {
  frost?: FrostLevel;
  crystals?: boolean;
  variant?: 'rounded' | 'pill';
}

const FROST_CLASS_MAP: Record<FrostLevel, string> = {
  light: 'frozen-frost-light',
  medium: 'frozen-frost-medium',
  heavy: 'frozen-frost-heavy',
};

export const FrozenCard = forwardRef<HTMLDivElement, FrozenCardProps>(
  function FrozenCard(
    {
      frost = 'light',
      crystals = true,
      variant = 'rounded',
      className = '',
      children,
      ...rest
    },
    ref
  ) {
    const radiusClass = variant === 'pill' ? 'rounded-full' : 'rounded-[26px]';

    return (
      <div
        ref={ref}
        className={`frozen-surface ${FROST_CLASS_MAP[frost]} ${radiusClass} relative overflow-hidden ${className}`}
        {...rest}
      >
        {crystals && <FrozenCrystals subtle={frost === 'light'} />}
        {children}
      </div>
    );
  }
);
