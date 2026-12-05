import { createElement, type ReactNode } from 'react';

type LineRevealProps = {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'h2' | 'h3';
};

export function LineReveal({
  children,
  className = '',
  as = 'div',
}: LineRevealProps) {
  return (
    <div className="line-reveal-mask block overflow-hidden">
      {createElement(
        as,
        { className: `line-reveal-target ${className}`.trim(), 'data-line-reveal': true },
        children,
      )}
    </div>
  );
}
