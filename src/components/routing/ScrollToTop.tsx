import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { shouldResetScroll } from '@/lib/scroll';

export function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (shouldResetScroll(previousPathname.current, pathname)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    previousPathname.current = pathname;
  }, [pathname]);

  return <Outlet />;
}
