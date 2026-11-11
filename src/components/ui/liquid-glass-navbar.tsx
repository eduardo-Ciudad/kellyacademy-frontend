/**
 * Nimbus UI · Liquid Navbar — "Waterline"
 * Adapted for Kelly Academy's route-controlled mobile tab bar.
 * Original component licensed under MIT.
 * by guglielmogiannattasio.it
 */

import { motion, useReducedMotion } from 'motion/react';
import {
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { springSnap } from '@/lib/motion';

export type LiquidNavItem = {
  label: string;
  to: string;
  icon: ReactNode;
  tour?: string;
};

export type LiquidNavbarProps = {
  items: readonly LiquidNavItem[];
  active: number | null;
  center?: ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

export function LiquidNavbar({
  items,
  active,
  center,
  ariaLabel = 'Navegação principal',
  className,
  style,
}: LiquidNavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();

    const links = Array.from(
      navRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? [],
    );
    if (links.length === 0) return;

    const focusedIndex = links.findIndex(
      (item) => item === document.activeElement,
    );
    const activeColumn = active == null ? 0 : active < 2 ? active : active + 1;
    const origin = focusedIndex >= 0 ? focusedIndex : activeColumn;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (origin + direction + links.length) % links.length;
    links[next]?.focus();
  }

  function renderItem(item: LiquidNavItem, index: number) {
    const selected = index === active;

    return (
      <Link
        key={item.to}
        to={item.to}
        data-tour={item.tour}
        aria-current={selected ? 'page' : undefined}
        aria-label={item.label}
        className={`focus-visible:ring-accent-text relative flex min-h-11 min-w-0 flex-col items-center justify-center gap-1 rounded-full text-[12px] leading-none font-semibold tracking-[-0.01em] no-underline transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset ${selected ? 'text-accent-text' : 'text-text-3'}`}
      >
        {selected && (
          <motion.span
            layoutId="tabbar-indicator"
            aria-hidden="true"
            className="absolute inset-1 rounded-full bg-[rgb(47_91_255_/_0.16)] shadow-[inset_0_0_0_1px_rgb(127_155_255_/_0.18)]"
            transition={reduceMotion ? { duration: 0 } : springSnap}
          />
        )}
        <span
          className="relative z-10 inline-flex [&_svg]:size-5"
          aria-hidden="true"
        >
          {item.icon}
        </span>
        <span className="relative z-10 whitespace-nowrap">{item.label}</span>
      </Link>
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={[
        'glass grid h-[62px] w-full grid-cols-5 items-stretch overflow-visible rounded-full p-1 select-none',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      onKeyDown={handleKeyDown}
    >
      {items.slice(0, 2).map(renderItem)}
      <div className="relative flex min-h-11 items-center justify-center">
        {center}
      </div>
      {items.slice(2).map((item, index) => renderItem(item, index + 2))}
    </nav>
  );
}

export { LiquidNavbar as Component };
export default LiquidNavbar;
