import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { rotaTemBotaoJulia } from '@/lib/julia';
import { useAnySheetOpen } from '@/components/layout/SheetState';

export function JuliaRouteGate({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const anySheetOpen = useAnySheetOpen();
  return rotaTemBotaoJulia(pathname) && !anySheetOpen ? children : null;
}
