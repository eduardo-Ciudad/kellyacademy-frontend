import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  abrirPortal,
  CODIGO_SEM_CLIENTE_PAGAMENTO,
} from '@/lib/assinatura';
import { ApiError } from '@/lib/api';
import { retryMessage } from '@/lib/password';

export function useAbrirPortal() {
  const [redirecionando, setRedirecionando] = useState(false);
  const mutation = useMutation({
    mutationFn: abrirPortal,
    onSuccess: ({ url }) => {
      setRedirecionando(true);
      window.location.assign(url);
    },
    onError: (error) => {
      if (
        error instanceof ApiError &&
        error.status === 409 &&
        error.codigo === CODIGO_SEM_CLIENTE_PAGAMENTO
      ) {
        toast.error('Você ainda não tem assinatura para gerenciar.');
        return;
      }

      if (error instanceof ApiError && error.status === 429) {
        toast.error(retryMessage(error.detail, error.retryAfter));
        return;
      }

      toast.error(
        error instanceof ApiError
          ? error.detail
          : 'Não foi possível abrir o gerenciamento da assinatura. Tente novamente.',
      );
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending || redirecionando,
  };
}
