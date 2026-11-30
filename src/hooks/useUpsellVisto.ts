import { useEffect, useRef } from 'react';
import { rastrear, type OrigemUpsell } from '@/lib/eventos';

export function useUpsellVisto(origem: OrigemUpsell, ativo = true) {
  const disparou = useRef(false);

  useEffect(() => {
    if (!ativo) {
      disparou.current = false;
      return;
    }
    if (disparou.current) return;
    disparou.current = true;
    rastrear('upsell_visto', { origem });
  }, [ativo, origem]);
}
