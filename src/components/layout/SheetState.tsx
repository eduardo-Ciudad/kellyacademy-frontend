import {
  createContext,
  useCallback,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

type SheetStateValue = {
  anySheetOpen: boolean;
  setSheetOpen: (id: string, open: boolean) => void;
};

const SheetStateContext = createContext<SheetStateValue>({
  anySheetOpen: false,
  setSheetOpen: () => undefined,
});

export function SheetStateProvider({ children }: PropsWithChildren) {
  const [openSheets, setOpenSheets] = useState<ReadonlySet<string>>(new Set());
  const setSheetOpen = useCallback((id: string, open: boolean) => {
    setOpenSheets((current) => {
      const alreadyOpen = current.has(id);
      if (alreadyOpen === open) return current;
      const next = new Set(current);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);
  const value = useMemo<SheetStateValue>(
    () => ({
      anySheetOpen: openSheets.size > 0,
      setSheetOpen,
    }),
    [openSheets, setSheetOpen],
  );

  return (
    <SheetStateContext.Provider value={value}>
      {children}
    </SheetStateContext.Provider>
  );
}

// Hooks ficam junto do provider para manter a API desse estado coesa.
// eslint-disable-next-line react-refresh/only-export-components
export function useSheetVisibility(id: string, open: boolean) {
  const { setSheetOpen } = useContext(SheetStateContext);
  useEffect(() => {
    setSheetOpen(id, open);
    return () => setSheetOpen(id, false);
  }, [id, open, setSheetOpen]);
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAnySheetOpen() {
  return useContext(SheetStateContext).anySheetOpen;
}
