import type { ReactNode } from 'react';
import { useRevealOnEnter } from '@/components/landing/fx/useRevealOnEnter';

export function MobileReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, revealed } = useRevealOnEnter<HTMLDivElement>();
  return <div ref={ref} className={`${revealed ? 'animate-[mobile-editorial-in_400ms_ease-out]' : 'opacity-0'} motion-reduce:animate-none motion-reduce:opacity-100 ${className}`}>{children}</div>;
}
