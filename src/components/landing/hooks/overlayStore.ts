import { useEffect, useSyncExternalStore } from 'react';

const openOverlays = new Set<string>();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export const overlayStore = {
  open: (id: string) => { openOverlays.add(id); emit(); },
  close: (id: string) => { openOverlays.delete(id); emit(); },
  isAnyOpen: () => openOverlays.size > 0,
  subscribe: (listener: () => void) => { listeners.add(listener); return () => listeners.delete(listener); },
};

export function useOverlayOpen() {
  return useSyncExternalStore(overlayStore.subscribe, overlayStore.isAnyOpen, () => false);
}

export function useOverlayLock(id: string, aberto: boolean) {
  useEffect(() => {
    if (!aberto) return;
    overlayStore.open(id);
    return () => overlayStore.close(id);
  }, [aberto, id]);
}
