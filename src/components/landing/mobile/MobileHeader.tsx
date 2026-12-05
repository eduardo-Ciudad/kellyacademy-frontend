import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { KellyLogo } from '@/components/brand/KellyLogo';
import { shouldUseSolidMobileHeader } from './mobileHeaderState';

export function MobileHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('#topo');
    if (!hero) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      setScrolled(shouldUseSolidMobileHeader(entry.boundingClientRect.bottom));
    }, { rootMargin: '-56px 0px 0px 0px' });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 h-14 border-b transition-colors duration-200 ${scrolled ? 'border-[#1f2130] bg-[#0b0c12]/96' : 'border-transparent bg-transparent'}`}>
      <nav className="mx-auto flex h-full items-center justify-between px-4">
        <a href="#topo" aria-label="Kelly Academy — início" className="focus-ring rounded-md"><KellyLogo size={21} /></a>
        <Link to="/entrar" className="focus-ring inline-flex min-h-11 items-center rounded-md px-1 text-[15px] font-semibold text-white">Entrar</Link>
      </nav>
    </header>
  );
}
