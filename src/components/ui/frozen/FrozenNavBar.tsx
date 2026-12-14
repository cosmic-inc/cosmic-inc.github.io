import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FrozenCrystals } from './FrozenCrystals';
import type { FrostLevel } from './FrozenButton';

export interface FrozenNavItem<T extends string = string> {
  id: T;
  label: string;
  icon?: ReactNode;
}

interface FrozenNavBarProps<T extends string = string> {
  items: FrozenNavItem<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  leading?: ReactNode;
  trailing?: ReactNode;
  layoutId?: string;
  ariaLabel?: string;
  roleType?: 'navigation' | 'tablist';
  frost?: FrostLevel;
  crystals?: boolean;
  className?: string;
  itemClassName?: string;
}

const FROST_CLASS_MAP: Record<FrostLevel, string> = {
  light: 'frozen-frost-light',
  medium: 'frozen-frost-medium',
  heavy: 'frozen-frost-heavy',
};

export function FrozenNavBar<T extends string = string>({
  items,
  activeId,
  onSelect,
  leading,
  trailing,
  layoutId = 'frozen-nav-active-pill',
  ariaLabel = 'Navigation',
  roleType = 'navigation',
  frost = 'medium',
  crystals = true,
  className = '',
  itemClassName = '',
}: FrozenNavBarProps<T>) {
  const isTablist = roleType === 'tablist';

  return (
    <div
      role={isTablist ? 'tablist' : undefined}
      aria-label={ariaLabel}
      className={`frozen-surface ${FROST_CLASS_MAP[frost]} relative inline-flex max-w-full flex-wrap items-center gap-1 overflow-hidden rounded-full p-1.5 ${className}`}
    >
      {crystals && <FrozenCrystals subtle={frost === 'light'} />}

      {leading && (
        <>
          <div className="relative z-10 flex items-center">{leading}</div>
          <span
            className="relative z-10 mx-0.5 h-4 w-px bg-white/30"
            aria-hidden="true"
          />
        </>
      )}

      <div
        className="relative z-10 flex flex-wrap items-center gap-0.5 sm:gap-1"
        role={isTablist ? undefined : 'list'}
      >
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role={isTablist ? 'tab' : undefined}
              aria-selected={isTablist ? isActive : undefined}
              aria-current={!isTablist && isActive ? 'page' : undefined}
              onClick={() => onSelect(item.id)}
              className={`relative inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/90 sm:px-4 sm:text-[13px] ${
                isActive
                  ? 'text-white'
                  : 'text-white/80 hover:text-white'
              } ${itemClassName}`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                    mass: 0.8,
                  }}
                  className="frozen-pill-active absolute inset-0 rounded-full"
                  aria-hidden="true"
                />
              )}
              {item.icon && (
                <span className="relative z-10 inline-flex shrink-0">
                  {item.icon}
                </span>
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {trailing && (
        <>
          <span
            className="relative z-10 mx-0.5 h-4 w-px bg-white/30"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center">{trailing}</div>
        </>
      )}
    </div>
  );
}
