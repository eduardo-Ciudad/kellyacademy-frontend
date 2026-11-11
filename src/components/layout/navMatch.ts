export type NavDestination = '/' | '/temas' | '/repertorio' | '/evolucao';

export const mobileNavDestinations: readonly NavDestination[] = [
  '/',
  '/temas',
  '/repertorio',
  '/evolucao',
];

export function isNavActive(to: NavDestination, pathname: string): boolean {
  if (to === '/') {
    return pathname === '/' || pathname.startsWith('/redacoes/');
  }

  return pathname === to || pathname.startsWith(`${to}/`);
}

export function activeTabFromPath(pathname: string): number | null {
  const index = mobileNavDestinations.findIndex((destination) =>
    isNavActive(destination, pathname),
  );
  return index >= 0 ? index : null;
}
