import type Lenis from 'lenis';

let currentLenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  currentLenis = instance;
}

export function getLenis() {
  return currentLenis;
}
