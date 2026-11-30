import { useEffect } from 'react';
import { rastrear, type OrigemUpsell } from '@/lib/eventos';

export const CHECKOUT_PENDENTE_KEY = 'kelly_checkout_pendente';
const DUAS_HORAS = 2 * 60 * 60 * 1000;

type CheckoutPendente = {
  ciclo: 'mensal' | 'anual';
  origem: OrigemUpsell;
  em: number;
};

export function useRastrearAssinaturaConcluida(confirmado: boolean) {
  useEffect(() => {
    if (!confirmado) return;

    try {
      const salvo = sessionStorage.getItem(CHECKOUT_PENDENTE_KEY);
      if (!salvo) return;
      const pendente = JSON.parse(salvo) as CheckoutPendente;
      sessionStorage.removeItem(CHECKOUT_PENDENTE_KEY);
      if (
        typeof pendente.em !== 'number' ||
        Date.now() - pendente.em >= DUAS_HORAS
      )
        return;
      if (
        (pendente.ciclo !== 'mensal' && pendente.ciclo !== 'anual') ||
        typeof pendente.origem !== 'string'
      )
        return;
      rastrear('assinatura_concluida', {
        ciclo: pendente.ciclo,
        origem: pendente.origem,
      });
    } catch {
      try {
        sessionStorage.removeItem(CHECKOUT_PENDENTE_KEY);
      } catch {
        // Storage may be unavailable.
      }
    }
  }, [confirmado]);
}
