import { BarChart3, BookOpenText, FileText, Library, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { activeTabFromPath } from '@/components/layout/navMatch';
import {
  LiquidNavbar,
  type LiquidNavItem,
} from '@/components/ui/liquid-glass-navbar';
import { useAuth } from '@/lib/auth';
import { springSnap } from '@/lib/motion';

const editorRoutePattern = /^\/temas\/[^/]+\/(?:escrever|foto)\/?$/;
const MotionLink = motion.create(Link);

const mobileItems: readonly LiquidNavItem[] = [
  {
    to: '/',
    label: 'Redações',
    icon: <FileText strokeWidth={1.8} />,
  },
  {
    to: '/temas',
    label: 'Temas',
    icon: <BookOpenText strokeWidth={1.8} />,
    tour: 'temas',
  },
  {
    to: '/repertorio',
    label: 'Repertório',
    icon: <Library strokeWidth={1.8} />,
    tour: 'repertorio',
  },
  {
    to: '/evolucao',
    label: 'Evolução',
    icon: <BarChart3 strokeWidth={1.8} />,
    tour: 'evolucao',
  },
];

export function BottomNav() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const reduceMotion = useReducedMotion();

  if (!isAuthenticated || editorRoutePattern.test(location.pathname))
    return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex h-[var(--bottom-nav-h)] items-end px-3 pb-[calc(10px+env(safe-area-inset-bottom))] lg:hidden">
      <LiquidNavbar
        items={mobileItems}
        active={activeTabFromPath(location.pathname)}
        center={
          <MotionLink
            to="/nova-redacao"
            data-tour="nova-redacao"
            aria-label="Nova redação"
            className="focus-ring bg-accent outline-bg pointer-events-auto relative z-20 flex size-14 -translate-y-3.5 items-center justify-center rounded-full text-white shadow-[var(--glass-shadow)] outline-4"
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            transition={springSnap}
          >
            <Plus size={24} strokeWidth={2.2} aria-hidden="true" />
          </MotionLink>
        }
        className="pointer-events-auto min-w-0 flex-1"
      />
    </div>
  );
}
